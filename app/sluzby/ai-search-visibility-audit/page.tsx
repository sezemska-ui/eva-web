import { FinalCta, LABEL, LEAD } from "@/components/Ui";
import { Band, CatalogList, ServiceHero, Text } from "@/components/ServicePage";
import { AUDIT_VIDEO as VIDEO, auditVideoSchema } from "@/lib/auditVideo";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Audit AI viditelnosti | Eva Sezemská",
  description:
    "Zjistím, jak vás dnes vidí ChatGPT, Perplexity a Přehled od AI v Googlu a proč AI někdy doporučí konkurenci místo vás.",
  path: "/sluzby/ai-search-visibility-audit",
});

const NO_ACCESS = "bez přístupů";

// Co na webu kontroluji a jestli k tomu potřebuji přístup od klienta
const WEB_CHECKS: { title: string; text?: string; access: string }[] = [
  { title: "Přístup AI robotů", text: "smí ChatGPT, Perplexity a Google váš web číst?", access: NO_ACCESS },
  { title: "Čitelnost bez JavaScriptu", text: "vidí robot váš text, nebo prázdnou stránku?", access: NO_ACCESS },
  { title: "Strukturovaná data", text: "rozumí AI, kdo jste, co nabízíte a kde působíte?", access: NO_ACCESS },
  { title: "Rychlost na mobilu", access: NO_ACCESS },
  { title: "Sitemap, kanonické adresy a přesměrování", access: NO_ACCESS },
  { title: "Nadpisy, titulky a popisy stránek", access: NO_ACCESS },
  { title: "Popis pro AI (llms.txt)", access: NO_ACCESS },
  { title: "Indexace", text: "které stránky Google zná, které vyřadil a proč", access: "s přístupem do Search Console" },
  { title: "Návštěvnost", text: "odkud lidé chodí, včetně návštěv z AI nástrojů", access: "s přístupem do analytiky" },
];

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
          ["váš čas", "Nepotřebuji přístupy do webu. Váš čas zabere jen závěrečné projití, případně pár doplňujících otázek."],
        ]}
      >
        <p className={LEAD}>
          Než začneme cokoli měnit, potřebujeme vědět, jak vás dnes vidí
          Google, AI a weby, ze kterých AI o firmách čerpá.
        </p>
      </ServiceHero>

      <Band tone="navy" label="01 – co report neukáže" title="Chyby, které běžný SEO report neukáže">
        <Text tone="navy">
          V mém testu v Českém ráji AI doporučila rodinám Hotel Pošta, ale
          odkaz vedl na pobočku České pošty. Fotografku z mé případové studie
          AI zaměnila s jinou osobou. Takové chyby odhalí jen test odpovědí
          AI, ne pozice ve vyhledávání.
        </Text>
      </Band>

      <Band tone="paper-2" split={false} label="02 – co audit prověří" title="Co audit AI viditelnosti prověří?">
        <CatalogList
          items={[
            { n: "01", title: "Viditelnost v AI", text: "Jestli vás ChatGPT, Perplexity a Přehled od AI v Googlu doporučí u dotazů, které pokládají vaši zákazníci." },
            { n: "02", title: "Chvíle rozhodnutí", text: "Kdy vás AI zná, a přesto doporučí někoho jiného." },
            { n: "03", title: "Konkurence", text: "Koho AI doporučuje místo vás a čím ji přesvědčil." },
            { n: "04", title: "Údaje o firmě", text: "Jestli vás AI správně pozná: shoduje se název, adresa a telefon všude, kde o vás čte?" },
            { n: "05", title: "Obsah webu", text: "Jestli web odpovídá na otázky, které zákazníci řeší, když se rozhodují." },
            { n: "06", title: "Technické základy", text: "Co brání vyhledávačům a AI web přečíst." },
            { n: "07", title: "Důvěryhodnost", text: "Co o vás říkají jiné zdroje: recenze, katalogy, média." },
          ]}
        />
      </Band>

      <Band
        split={false}
        label="03 – reverzní analýza"
        title="Od odpovědi AI zpět ke zdroji."
        intro={
          <Text>
            Nezačínám kontrolou webu podle šablony. Začínám tím, co AI vašemu
            zákazníkovi skutečně odpověděla, a postupuji zpět: odkud tu
            informaci vzala, proč použila zdroj konkurence místo vašeho a co jí
            na vašem webu a v dalších zdrojích chybělo.
          </Text>
        }
      >
        <CatalogList
          items={[
            { n: "01", title: "Odpověď", text: "Koho AI doporučila a co o vás řekla." },
            { n: "02", title: "Zdroje", text: "Odkud AI čerpala: stránky, katalogy a recenze, které cituje." },
            { n: "03", title: "Váš web", text: "Proč ho AI nepoužila nebo mu nerozuměla." },
            { n: "04", title: "Další zdroje", text: "Katalogy, recenze, média a profil na Googlu." },
          ]}
        />
        <div className="mt-12 flex flex-col gap-6">
          <h3 className="font-serif text-[26px] font-normal leading-[1.2] text-ink md:text-[32px]">
            Co přitom na webu kontroluji
          </h3>
          <ul className="border-b border-rule">
            {WEB_CHECKS.map(({ title, text, access }) => (
              <li
                key={title}
                className="grid grid-cols-1 items-baseline gap-x-12 gap-y-1 border-t border-rule py-4 md:grid-cols-[minmax(0,1fr)_auto]"
              >
                <span className="text-[17px] leading-[1.6] text-ink-2">
                  <span className="font-semibold text-ink">{title}</span>
                  {text && `: ${text}`}
                </span>
                <span className={`${LABEL} md:text-right`}>{access}</span>
              </li>
            ))}
          </ul>
          <p className={LABEL}>technická zjištění dostane váš webmaster jako seznam úkolů</p>
        </div>
      </Band>

      <Band tone="paper-2" label="04 – jak testuji" title="Jak testuji">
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
        <figure className="max-w-[960px]">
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(auditVideoSchema) }}
        />
      </Band>

      <Band tone="paper-2" label="06 – jasné priority" title="Nedostanete seznam 87 úkolů.">
        <Text>Dostanete jasnou strukturu: co nefunguje, proč na tom záleží, co změnit a co má prioritu.</Text>
      </Band>

      <Band split={false} label="07 – cena a termín" title="Kolik audit stojí a jak dlouho trvá?">
        <CatalogList
          items={[
            { title: "Cena", text: "20 000–40 000 Kč podle velikosti firmy a webu. Přesnou cenu řeknu po úvodní konzultaci a cenu konzultace odečtu." },
            { title: "Termín", text: "Obvykle do 15 pracovních dnů od potvrzení." },
            { title: "Váš čas", text: "Nepotřebuji přístupy do webu. Váš čas zabere jen závěrečné projití, případně pár doplňujících otázek." },
          ]}
        />
      </Band>

      <FinalCta number="08" title="Zjistěte, koho systémy doporučují místo vás.">
        Prvním krokem je konzultace. Pokud budete pokračovat auditem, cenu
        konzultace odečtu z ceny auditu.
      </FinalCta>
    </div>
  );
}
