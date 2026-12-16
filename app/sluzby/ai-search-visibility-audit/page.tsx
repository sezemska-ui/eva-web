import { FinalCta, LEAD } from "@/components/Ui";
import { Band, CatalogList, ServiceHero, Text } from "@/components/ServicePage";
import { SITE_URL } from "@/components/SiteJsonLd";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Audit AI viditelnosti | Eva Sezemská",
  description:
    "Zjistím, jak vás dnes vidí ChatGPT, Perplexity a Přehled od AI v Googlu a proč AI někdy doporučí konkurenci místo vás.",
  path: "/sluzby/ai-search-visibility-audit",
});

const VIDEO = {
  src: "/videos/ukazka-auditu-ai-viditelnosti.mp4",
  poster: "/images/ukazka-auditu-ai-viditelnosti.webp",
};

const videoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Ukázka výstupu auditu AI viditelnosti",
  description:
    "Ukázková webová aplikace s výsledky auditu AI viditelnosti pro fiktivní firmu: shrnutí, zjištění s doklady, výsledky testu v ChatGPT, Googlu a Perplexity, srovnání s konkurencí a seznam kroků.",
  thumbnailUrl: `${SITE_URL}${VIDEO.poster}`,
  contentUrl: `${SITE_URL}${VIDEO.src}`,
  uploadDate: "2026-11-15",
  duration: "PT58S",
  inLanguage: "cs",
  publisher: { "@id": `${SITE_URL}/#business` },
};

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

      <Band label="03 – jak testuji" title="Jak testuji">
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
        label="04 – co dostanete"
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      </Band>

      <Band label="05 – jasné priority" title="Nedostanete seznam 87 úkolů.">
        <Text>Dostanete jasnou strukturu: co nefunguje, proč na tom záleží, co změnit a co má prioritu.</Text>
      </Band>

      <Band tone="paper-2" split={false} label="06 – cena a termín" title="Kolik audit stojí a jak dlouho trvá?">
        <CatalogList
          items={[
            { title: "Cena", text: "20 000–40 000 Kč podle velikosti firmy a webu. Přesnou cenu řeknu po úvodní konzultaci a cenu konzultace odečtu." },
            { title: "Termín", text: "Obvykle do 15 pracovních dnů od potvrzení." },
            { title: "Váš čas", text: "Nepotřebuji přístupy do webu. Váš čas zabere jen závěrečné projití, případně pár doplňujících otázek." },
          ]}
        />
      </Band>

      <FinalCta number="07" title="Zjistěte, koho systémy doporučují místo vás.">
        Prvním krokem je konzultace. Pokud budete pokračovat auditem, cenu
        konzultace odečtu z ceny auditu.
      </FinalCta>
    </div>
  );
}
