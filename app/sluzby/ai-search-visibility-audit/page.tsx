import {
  CatalogFacts,
  ConsultationButton,
  CONSULTATION_PRICE,
  FinalCta,
  LABEL,
  LABEL_ON_NAVY,
  LEAD,
  WRAP,
} from "@/components/Ui";
import { Band, ServiceHero, Text } from "@/components/ServicePage";
import { AUDIT_VIDEO as VIDEO, auditVideoSchema } from "@/lib/auditVideo";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Audit AI viditelnosti | Eva Sezemská",
  description:
    "Zjistím, jak vás dnes vidí ChatGPT, Perplexity a Přehled od AI v Googlu a proč AI někdy doporučí konkurenci místo vás.",
  path: "/sluzby/ai-search-visibility-audit",
});

const CLIENT_TIME =
  "Přístupy do webu nepotřebuji. Pokud mi zpřístupníte Search Console a analytiku, prověřím i indexaci a návštěvnost. Váš čas zabere jen závěrečné projití, případně pár doplňujících otázek.";

type Item = { title: string; text?: string };

// Sedm oblastí auditu ve třech skupinách
const AREAS: { group: string; items: Item[] }[] = [
  {
    group: "co říká AI",
    items: [
      { title: "Viditelnost v AI", text: "Jestli vás ChatGPT, Perplexity a Přehled od AI v Googlu doporučí u dotazů, které pokládají vaši zákazníci." },
      { title: "Chvíle rozhodnutí", text: "Kdy vás AI zná, a přesto doporučí někoho jiného." },
      { title: "Konkurence", text: "Koho AI doporučuje místo vás a čím ji přesvědčil." },
    ],
  },
  {
    group: "váš web",
    items: [
      { title: "Obsah webu", text: "Jestli web odpovídá na otázky, které zákazníci řeší, když se rozhodují." },
      { title: "Technické základy", text: "Co brání vyhledávačům a AI web přečíst." },
    ],
  },
  {
    group: "zdroje mimo web",
    items: [
      { title: "Údaje o firmě", text: "Jestli vás AI správně pozná: shoduje se název, adresa a telefon všude, kde o vás čte?" },
      { title: "Důvěryhodnost", text: "Co o vás říkají jiné zdroje: recenze, katalogy, média." },
    ],
  },
];

// Reverzní analýza: cesta od odpovědi AI ke zdroji
const STEPS: Item[] = [
  { title: "Odpověď", text: "Koho AI doporučila a co o vás řekla." },
  { title: "Zdroje", text: "Odkud AI čerpala: stránky, katalogy a recenze, které cituje." },
  { title: "Váš web", text: "Proč ho AI nepoužila nebo mu nerozuměla." },
  { title: "Další zdroje", text: "Katalogy, recenze, média a profil na Googlu." },
];

// Co na webu kontroluji sama a k čemu potřebuji přístup od klienta
const CHECKS_OPEN: Item[] = [
  { title: "Přístup AI robotů", text: "smí ChatGPT, Perplexity a Google váš web číst?" },
  { title: "Čitelnost bez JavaScriptu", text: "vidí robot váš text, nebo prázdnou stránku?" },
  { title: "Strukturovaná data", text: "rozumí AI, kdo jste, co nabízíte a kde působíte?" },
  { title: "Rychlost na mobilu" },
  { title: "Sitemap, kanonické adresy a přesměrování" },
  { title: "Nadpisy, titulky a popisy stránek" },
];
const CHECKS_ACCESS: (Item & { tool: string })[] = [
  { title: "Indexace", text: "které stránky Google zná, které vyřadil a proč", tool: "Search Console" },
  { title: "Návštěvnost", text: "odkud lidé chodí, včetně návštěv z AI nástrojů", tool: "analytika" },
];

const OUTPUTS: Item[] = [
  { title: "Webová aplikace", text: "Výsledky s doklady a seznam kroků, které si odškrtáváte." },
  { title: "Zpráva v PDF", text: "Zjištění a akční plán." },
  { title: "Seznam pro webaře", text: "Technická zjištění dostane váš webmaster jako seznam úkolů." },
];

const H3 = "font-serif text-[22px] font-normal leading-[1.25] text-ink md:text-[26px]";
const SMALL = "text-[17px] leading-[1.65] text-ink-2";

// Fajfka = kontroluji sama, plus = navíc s přístupem od klienta
function Mark({ plus = false }: { plus?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[7px] size-4 flex-none fill-none stroke-gold-text stroke-[1.5]">
      <path d={plus ? "M8 2.5v11M2.5 8h11" : "M2.5 8.5l3.5 3.5 7.5-8"} />
    </svg>
  );
}

export default function Audit() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Služby", href: "/sluzby" }, { label: "Audit AI viditelnosti" }]}
        eyebrow="SEO pro AI vyhledávání"
        title="Audit AI viditelnosti: nejprve zjistíme, kde skutečně stojíte."
        facts={[
          ["cena", "20 000–40 000 Kč podle velikosti firmy a webu. Přesnou cenu řeknu po úvodní konzultaci a cenu konzultace odečtu."],
          ["termín", "Obvykle do 15 pracovních dnů od potvrzení."],
          ["co dostanete", "Zprávu v PDF s akčním plánem, webovou aplikaci s výsledky a 60minutové projití výsledků."],
          ["váš čas", CLIENT_TIME],
        ]}
      >
        <p className={LEAD}>
          Než začneme cokoli měnit, potřebujeme vědět, jak vás dnes vidí
          Google, AI a weby, ze kterých AI o firmách čerpá.
        </p>
        <div className="mt-2 flex flex-col items-start gap-4">
          <ConsultationButton />
          <span className={LABEL}>{CONSULTATION_PRICE}</span>
        </div>
      </ServiceHero>

      <Band tone="paper-2" split={false} label="01 – co report neukáže" title="Chyby, které běžný SEO report neukáže">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            "V mém testu v Českém ráji AI doporučila rodinám Hotel Pošta, ale odkaz vedl na pobočku České pošty.",
            "Fotografku z mé případové studie AI zaměnila s\u00a0jinou osobou.",
          ].map((example) => (
            <p
              key={example}
              className="border border-rule bg-paper p-6 font-serif text-[22px] leading-[1.4] text-ink md:p-10 md:text-[26px]"
            >
              {example}
            </p>
          ))}
        </div>
        <Text>Takové chyby odhalí jen test odpovědí AI, ne pozice ve vyhledávání.</Text>
      </Band>

      <Band split={false} label="02 – co audit prověří" title="Co audit AI viditelnosti prověří?">
        <div className="grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-3">
          {AREAS.map(({ group, items }) => (
            <div key={group}>
              <h3 className={`border-b border-gold pb-4 ${LABEL}`}>{group}</h3>
              <ul>
                {items.map(({ title, text }) => (
                  <li key={title} className="flex flex-col gap-2 border-b border-rule py-6 last:border-b-0">
                    <h4 className={H3}>{title}</h4>
                    <p className={SMALL}>{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Band>

      <Band
        tone="navy"
        split={false}
        label="03 – reverzní analýza"
        title="Od odpovědi AI zpět ke zdroji."
        intro={
          <Text tone="navy">
            Nezačínám kontrolou webu podle šablony. Začínám tím, co AI vašemu
            zákazníkovi skutečně odpověděla, a postupuji zpět: odkud tu
            informaci vzala, proč použila zdroj konkurence místo vašeho a co jí
            na vašem webu a v dalších zdrojích chybělo.
          </Text>
        }
      >
        {/* Zlatá linka: na počítači vodorovně nad kroky, na mobilu svisle vedle nich */}
        <ol className="ml-[5px] grid grid-cols-1 border-l border-gold-on-navy lg:ml-0 lg:mt-6 lg:grid-cols-4 lg:border-l-0 lg:border-t">
          {STEPS.map(({ title, text }, i) => (
            <li key={title} className="relative flex flex-col gap-3 pb-12 pl-8 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-10 lg:pt-10">
              <span
                aria-hidden="true"
                className="absolute -left-[6px] top-[5px] size-[11px] bg-gold-on-navy lg:-top-[6px] lg:left-0"
              />
              <span className={LABEL_ON_NAVY}>{`0${i + 1}`}</span>
              <h3 className="font-serif text-[26px] font-normal leading-[1.2] text-on-navy md:text-[32px]">{title}</h3>
              <p className="max-w-[34em] text-[17px] leading-[1.65] text-on-navy-2">{text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <section className="bg-paper-2">
        <div className={`${WRAP} flex flex-col gap-10 py-20 md:py-28`}>
          <h2 className="font-serif text-[28px] font-normal leading-[1.2] text-ink md:text-[36px]">
            Co přitom na webu kontroluji
          </h2>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="border border-rule bg-paper p-6 md:p-10">
              <h3 className={`pb-5 ${LABEL}`}>bez přístupů</h3>
              <ul>
                {CHECKS_OPEN.map(({ title, text }) => (
                  <li key={title} className={`flex gap-4 border-t border-rule py-4 last:pb-0 ${SMALL}`}>
                    <Mark />
                    <span>
                      <span className="font-semibold text-ink">{title}</span>
                      {text && `: ${text}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-gold bg-paper p-6 md:p-10">
              <h3 className={`pb-5 ${LABEL}`}>s vaším přístupem</h3>
              <ul>
                {CHECKS_ACCESS.map(({ title, text, tool }) => (
                  <li key={title} className={`flex gap-4 border-t border-rule py-4 last:pb-0 ${SMALL}`}>
                    <Mark plus />
                    <span>
                      <span className="font-semibold text-ink">{title}</span>
                      {`: ${text}`}
                      <span className={`mt-1 block ${LABEL}`}>{tool}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Band label="04 – jak testuji" title="Jak testuji">
        <Text>
          Každý audit stojí na skutečných testech, ne na odhadech. Dotazy, které
          by položili vaši zákazníci, zadávám ve třech nástrojích – ChatGPT,
          Perplexity a Přehledu od AI v Googlu. Každý dotaz opakuji, protože AI neodpovídá
          pokaždé stejně, a každou odpověď ukládám jako doklad. Ve zprávě
          rozlišuji, co je ověřené, co je pravděpodobné a co je potřeba ještě
          ověřit.
        </Text>
      </Band>

      <Band
        tone="paper-2"
        split={false}
        label="05 – co dostanete"
        title="Co z auditu dostanete: aplikace, PDF a seznam pro webaře"
        intro={
          <Text>
            Spolu se zprávou v PDF dostanete webovou aplikaci s výsledky. Ve
            videu je ukázková verze: firma i data jsou vymyšlené, struktura je
            stejná jako u skutečného auditu.
          </Text>
        }
      >
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <figure>
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={VIDEO.poster}
              aria-label="Video: ukázka webové aplikace s výsledky auditu AI viditelnosti"
              className="aspect-video w-full border border-rule bg-navy"
            >
              <source src={VIDEO.src} type="video/mp4" />
            </video>
            <figcaption className="mt-4 max-w-[65ch] text-[15px] leading-[1.6] text-muted">
              Video bez zvuku, s titulky, 58 s. Ukazuje shrnutí s hlavními čísly,
              zjištění s doklady, výsledky testu v ChatGPT, Googlu a Perplexity,
              srovnání s konkurencí a seznam kroků, které si odškrtáváte.
            </figcaption>
          </figure>
          <ul className="border-b border-rule">
            {OUTPUTS.map(({ title, text }) => (
              <li key={title} className="flex flex-col gap-2 border-t border-rule py-6">
                <h3 className={H3}>{title}</h3>
                <p className={SMALL}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 grid grid-cols-1 items-baseline gap-x-12 gap-y-4 border-t border-gold pt-8 md:grid-cols-2">
          <h3 className="font-serif text-[26px] font-normal leading-[1.2] text-ink md:text-[32px]">
            Nedostanete seznam 87 úkolů.
          </h3>
          <Text>Dostanete jasnou strukturu: co nefunguje, proč na tom záleží, co změnit a co má prioritu.</Text>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(auditVideoSchema) }}
        />
      </Band>

      <Band split={false} label="06 – cena a termín" title="Kolik audit stojí a jak dlouho trvá?">
        <div className="grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,96px)] gap-y-12 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <p className="font-serif text-[36px] font-light leading-none tracking-[-0.01em] text-ink sm:text-[48px] lg:text-[56px]">
              {"20\u00a0000–40\u00a0000\u00a0Kč"}
            </p>
            <Text>
              Podle velikosti firmy a webu. Přesnou cenu řeknu po úvodní
              konzultaci a cenu konzultace odečtu.
            </Text>
            <div className="mt-2 flex flex-col items-start gap-4">
              <ConsultationButton />
              <span className={LABEL}>{CONSULTATION_PRICE}</span>
            </div>
          </div>
          <CatalogFacts
            rows={[
              ["termín", "Obvykle do 15 pracovních dnů od potvrzení."],
              ["váš čas", CLIENT_TIME],
            ]}
          />
        </div>
      </Band>

      <FinalCta number="07" title="Zjistěte, koho systémy doporučují místo vás.">
        Prvním krokem je konzultace. Pokud budete pokračovat auditem, cenu
        konzultace odečtu z ceny auditu.
      </FinalCta>
    </div>
  );
}
