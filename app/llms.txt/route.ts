import { readFileSync } from "node:fs";
import path from "node:path";
import { after } from "next/server";

// llms.txt se posílá přes funkci, aby šlo změřit, které AI roboty si ho berou.
// Obsah je beze změny v content/llms.txt. Do GA4 jde jen název robota; u lidí se nic neukládá.

const BODY = readFileSync(path.join(process.cwd(), "content", "llms.txt"), "utf8");

const GA_MEASUREMENT_ID = "G-WGZSN42B17";

// Pořadí je důležité: konkrétnější názvy dřív (ChatGPT-User před GPTBot apod.)
const BOTS: [RegExp, string][] = [
  [/OAI-SearchBot/i, "OAI-SearchBot"],
  [/ChatGPT-User/i, "ChatGPT-User"],
  [/GPTBot/i, "GPTBot"],
  [/Claude-SearchBot/i, "Claude-SearchBot"],
  [/Claude-User/i, "Claude-User"],
  [/ClaudeBot/i, "ClaudeBot"],
  [/anthropic-ai/i, "anthropic-ai"],
  [/Perplexity-User/i, "Perplexity-User"],
  [/PerplexityBot/i, "PerplexityBot"],
  [/Google-Extended/i, "Google-Extended"],
  [/Google-CloudVertexBot/i, "Google-CloudVertexBot"],
  [/Googlebot/i, "Googlebot"],
  [/bingbot/i, "Bingbot"],
  [/Applebot/i, "Applebot"],
  [/Amazonbot/i, "Amazonbot"],
  [/meta-externalagent|meta-externalfetcher|facebookexternalhit/i, "Meta"],
  [/Bytespider/i, "Bytespider"],
  [/CCBot/i, "CCBot"],
  [/DuckAssistBot/i, "DuckAssistBot"],
  [/MistralAI-User/i, "MistralAI-User"],
  [/cohere-ai/i, "cohere-ai"],
  [/YouBot/i, "YouBot"],
  [/SeznamBot/i, "SeznamBot"],
];

// Vlastní kontroly webu se neměří: curl -A "searchstrategy-kontrola" …/llms.txt
const OWN_CHECK = /searchstrategy-kontrola/i;

const GENERIC_BOT = /bot|crawl|spider|fetch|scrap|python-requests|curl|wget|httpx|axios|node-fetch|go-http/i;

function classify(ua: string): { bot: string; ua?: string } {
  for (const [re, name] of BOTS) if (re.test(ua)) return { bot: name };
  // Neznámý robot: uložit začátek hlavičky, ať se dá dohledat, kdo to je
  if (GENERIC_BOT.test(ua)) return { bot: "jiný robot", ua: ua.slice(0, 100) };
  // Člověk nebo prohlížeč: žádná data o něm
  return { bot: "prohlížeč" };
}

// Stálé ID na robota ve tvaru, jaký používá GA4 („číslo.číslo“): „uživatelé“ = počet různých robotů
function clientId(bot: string) {
  let h = 0;
  for (const ch of bot) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return `${h}.1700000000`;
}

// Při prvním požadavku v instanci ověří obsah zprávy přes ladicí adresu GA4 a výsledek zapíše do logu
let validated = false;

async function track(ua: string) {
  const { bot, ua: botUa } = classify(ua);
  const secret = process.env.GA4_API_SECRET;
  if (!secret) {
    console.warn(`llms.txt: ${bot} – GA4_API_SECRET chybí, nic se neposílá`);
    return;
  }
  const query = `measurement_id=${GA_MEASUREMENT_ID}&api_secret=${encodeURIComponent(secret.trim())}`;
  const body = JSON.stringify({
    client_id: clientId(bot),
    non_personalized_ads: true,
    events: [
      {
        name: "llms_txt_fetch",
        params: {
          bot_name: bot,
          ...(botUa ? { bot_user_agent: botUa } : {}),
          session_id: Math.floor(Date.now() / 1000),
          engagement_time_msec: 1,
        },
      },
    ],
  });
  try {
    if (!validated) {
      validated = true;
      const check = await fetch(`https://www.google-analytics.com/debug/mp/collect?${query}`, {
        method: "POST",
        body,
        signal: AbortSignal.timeout(3000),
      });
      console.log(`llms.txt: kontrola GA4 ${check.status} ${await check.text()}`);
    }
    const res = await fetch(`https://www.google-analytics.com/mp/collect?${query}`, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(3000),
    });
    console.log(`llms.txt: ${bot} → GA4 ${res.status}`);
  } catch (e) {
    // Měření nesmí nikdy rozbít odpověď
    console.warn(`llms.txt: ${bot} – odeslání do GA4 selhalo: ${e instanceof Error ? e.message : e}`);
  }
}

export function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (!OWN_CHECK.test(ua)) after(() => track(ua));
  return new Response(BODY, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
