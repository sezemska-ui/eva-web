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

const GENERIC_BOT = /bot|crawl|spider|fetch|scrap|python-requests|curl|wget|httpx|axios|node-fetch|go-http/i;

function classify(ua: string): { bot: string; ua?: string } {
  for (const [re, name] of BOTS) if (re.test(ua)) return { bot: name };
  // Neznámý robot: uložit začátek hlavičky, ať se dá dohledat, kdo to je
  if (GENERIC_BOT.test(ua)) return { bot: "jiný robot", ua: ua.slice(0, 100) };
  // Člověk nebo prohlížeč: žádná data o něm
  return { bot: "prohlížeč" };
}

async function track(ua: string) {
  const secret = process.env.GA4_API_SECRET;
  if (!secret) return;
  const { bot, ua: botUa } = classify(ua);
  const url = `https://www.google-analytics.com/mp/collect?measurement_id=${GA_MEASUREMENT_ID}&api_secret=${secret}`;
  try {
    await fetch(url, {
      method: "POST",
      body: JSON.stringify({
        // Stálé ID na robota: v GA4 pak „uživatelé“ = počet různých robotů
        client_id: `bot.${bot.replace(/\s/g, "-")}`,
        non_personalized_ads: true,
        events: [
          {
            name: "llms_txt_fetch",
            params: {
              bot_name: bot,
              ...(botUa ? { bot_user_agent: botUa } : {}),
              session_id: String(Math.floor(Date.now() / 1000)),
              engagement_time_msec: 1,
            },
          },
        ],
      }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // Měření nesmí nikdy rozbít odpověď
  }
}

export function GET(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  after(() => track(ua));
  return new Response(BODY, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
