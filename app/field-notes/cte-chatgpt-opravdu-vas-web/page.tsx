import Image from "next/image";
import Link from "next/link";
import { H1, H2, P, Section } from "@/components/Ui";
import { NoteBox, AuthorBox, WhatThisMeans } from "@/components/ArticleParts";
import { ArticleJsonLd, Breadcrumbs, FAQJsonLd } from "@/components/Seo";
import NoteArticle, { NoteFindings } from "@/components/NoteArticle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getNote } from "@/lib/fieldNotes";

const TITLE = "Čte ChatGPT opravdu váš web? Test se záznamy serveru | Eva Sezemská";
const HEADLINE = "Čte ChatGPT opravdu váš web, nebo jen jeho starou verzi?";
const DESCRIPTION =
  "ChatGPT napsal, že můj web otevřel. Záznamy serveru ukázaly něco jiného. Proč AI uvádí staré ceny a názvy služeb a jak si to ověříte u své firmy.";
const URL_PATH = "/field-notes/cte-chatgpt-opravdu-vas-web";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: URL_PATH,
  article: {
    publishedTime: getNote(URL_PATH).datePublished,
    modifiedTime: getNote(URL_PATH).dateModified,
  },
});

const linkClass =
  "text-ink underline decoration-rule underline-offset-4 hover:decoration-ink";
const strongClass = "font-semibold text-ink";
const listItemClass = "text-[15px] text-ink-2";
const h3Class = "mb-3 mt-8 font-serif text-lg text-ink";

// Stejný text jako ve viditelné sekci „Časté otázky“, pro FAQPage schema
const faq = [
  {
    q: "Proč ChatGPT uvádí staré informace o mé firmě?",
    a: "Může vycházet ze starší uložené kopie vašeho webu nebo z jiných webů, kde staré údaje zůstaly. Nejdřív proto zkontrolujte, jestli máte všude stejné a aktuální informace.",
  },
  {
    q: "Znamená hláška, že se ChatGPT na web nedostane, chybu webu?",
    a: "Ne vždy. Chyba může být i na straně ChatGPT. Zkuste to znovu v novém chatu s celou adresou stránky. Když to nepomůže, nechte zkontrolovat robots.txt, firewall a záznamy serveru.",
  },
  {
    q: "Za jak dlouho se změna na webu projeví v odpovědích AI?",
    a: "Pevná lhůta neexistuje. Ve studii KAUST se odpovědi OpenAI začaly aktualizovat zhruba po 30 minutách, u jiných AI zůstaly zastaralé den i déle. U mě se v jedné odpovědi objevily názvy služeb, které na webu nebyly už víc než měsíc.",
  },
];

// Výřez ze skutečné odpovědi s popiskem
function Screenshot({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}) {
  return (
    <figure className="my-8">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 896px) 100vw, 760px"
        className="h-auto w-full border border-rule"
      />
      <figcaption className="mt-3 text-[13px] italic leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

const tests: [string, string, string][] = [
  ["Najdi ceny Evy Sezemské (bez adresy)", "ceny nenašel", "nesledovala jsem zvlášť"],
  ["Adresa stránky Služby", "staré názvy služeb, cena auditu chybí", "ano, tři stránky"],
  ["Adresa auditu a pokyn opsat větu s cenou", "aktuální cena, doslova", "ne"],
  ["Stejný pokyn v jiném účtu", "aktuální cena a věta „Stránku jsem otevřela“", "ne"],
];

export default function Article() {
  return (
    <NoteArticle href={URL_PATH}>
      <ArticleJsonLd headline={HEADLINE} description={DESCRIPTION} url={URL_PATH} />
      <FAQJsonLd items={faq} />
      <Section>
        <Breadcrumbs
          items={[
            { label: "Domů", href: "/" },
            { label: "Z praxe", href: "/field-notes" },
            { label: "Čte ChatGPT opravdu váš web?" },
          ]}
        />
        <H1>{HEADLINE}</H1>

        <NoteBox label="ve zkratce">
          <ul className="flex flex-col gap-2 text-[14px] text-ink-2">
            <li>
              ChatGPT může odpovídat z uložené kopie vašeho webu. Z odpovědi to
              nepoznáte.
            </li>
            <li>
              V mém testu web živě navštívil, a přesto uvedl názvy služeb, které
              na něm už víc než měsíc nebyly.
            </li>
            <li>
              Jindy uvedl správnou cenu a tvrdil, že stránku otevřel. Server
              žádnou novou návštěvu nezaznamenal.
            </li>
            <li>
              Jestli u vás AI opravdu byla, ukážou jen záznamy serveru.
            </li>
          </ul>
        </NoteBox>

        <P>
          ChatGPT mi opakovaně tvrdil, že se na můj web nedostane. Pro někoho,
          kdo se živí{" "}
          <Link href="/sluzby/ai-search-visibility-audit" className={linkClass}>
            viditelností v AI
          </Link>
          , to není příjemná zpráva. Zkontrolovala
          jsem proto web, doménu i firewall a podívala se do záznamů serveru,
          kdo na web opravdu chodí.
        </P>
        <P>
          Web byl v pořádku a ChatGPT nic neblokovalo. Při hledání chyby jsem
          ale narazila na něco, co se může týkat i vaší firmy.
        </P>
      </Section>
      <NoteFindings href={URL_PATH} className="mb-14 lg:hidden" />

      <Section>
        <H2>Co odpověděl ChatGPT a co ukázal server</H2>
        <P>
          Během jednoho večera jsem ChatGPT zadala čtyři úkoly. Každou jeho
          návštěvu webu poznám podle označení ChatGPT-User, které{" "}
          <a
            href="https://developers.openai.com/api/docs/bots"
            target="_blank"
            rel="noopener"
            className={linkClass}
          >
            OpenAI používá pro stránky otevřené na přání uživatele
          </a>
          . Adresy návštěvníků jsem porovnala s oficiálním seznamem OpenAI.
        </P>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-[14px] text-ink-2">
            <thead>
              <tr className="border-b border-rule text-left font-mono text-[13px] tracking-[0.04em] text-muted">
                <th className="py-3 pr-4">Co jsem zadala</th>
                <th className="py-3 pr-4">Návštěva na serveru</th>
                <th className="py-3">Co odpověděl</th>
              </tr>
            </thead>
            <tbody>
              {tests.map(([a, b, c]) => (
                <tr key={a} className="border-b border-rule align-top last:border-b-0">
                  <th scope="row" className="py-3 pr-4 text-left font-normal text-ink">{a}</th>
                  <td className="py-3 pr-4">{c}</td>
                  <td className="py-3">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className={h3Class}>Byl na webu, ale odpověděl postaru</h3>
        <P>
          Když dostal adresu, otevřel Služby, Audit i Konzultaci. V odpovědi
          přesto uvedl staré anglické názvy, třeba „AI Search Visibility
          Audit“ nebo „Decision Moment“, a u auditu „Cena na vyžádání“. Názvy jsem přitom 14. listopadu
          nahradila českými a ve stejný den jsem na web přidala i cenu auditu.
          Test proběhl 17. prosince.
        </P>
        <Screenshot
          src="/images/chatgpt-stara-verze-webu.webp"
          alt="Odpověď ChatGPT: konzultace 4 500 Kč, u auditu Cena na vyžádání a tabulka oblastí auditu se starými anglickými názvy Decision Moment a Digital Entity"
          width={1116}
          height={1216}
          caption="Odpověď ze 17. prosince 2026. Cena konzultace sedí, cena auditu a názvy oblastí odpovídají verzi webu před 14. listopadem."
        />

        <h3 className={h3Class}>Odpověděl správně, ale na webu nebyl</h3>
        <P>
          Pak jsem chtěla, aby stránku auditu otevřel a doslova opsal větu s
          cenou. Opsal ji přesně a ve druhém účtu k tomu napsal: „Stránku jsem
          otevřela a načetla její obsah.“ Server ale při těchto dvou pokusech
          žádnou novou návštěvu ChatGPT nezaznamenal.
        </P>
        <P>
          Nejpravděpodobnější vysvětlení je, že použil kopii, kterou si uložil
          při návštěvě o pár minut dřív. Dovnitř ChatGPT nevidím, je to tedy
          závěr z toho, co jsem naměřila, ne jistota.
        </P>
        <Screenshot
          src="/images/chatgpt-opsana-cena-bez-navstevy.webp"
          alt="ChatGPT opsal větu s cenou auditu 20 000–40 000 Kč a tvrdí, že stránku otevřel a načetl její obsah"
          width={1144}
          height={545}
          caption="Cena je správně. Novou návštěvu stránky ale server v tu dobu nezaznamenal."
        />
      </Section>

      <Section>
        <H2>Proč ChatGPT neodpovídá podle dnešního webu?</H2>
        <P>
          Představte si knihovníka, který má u pultu kopie katalogů. Když se
          zeptáte, může dojít do skladu pro aktuální vydání. Nebo sáhne po
          kopii, kterou má po ruce. Odpoví vám v obou případech stejně jistě.
        </P>
        <ul className="mb-5 flex flex-col gap-3">
          <li className={listItemClass}>
            <strong className={strongClass}>Uložená kopie</strong> je rychlá, ale
            může být stará. Firmu v ní AI vidí takovou, jaká byla dřív.
          </li>
          <li className={listItemClass}>
            <strong className={strongClass}>Živá návštěva</strong> přinese
            aktuální stránku. Ani ta ale nezaručí, že se do odpovědi nedostane
            něco staršího.
          </li>
        </ul>
        <P>
          Nejsem jediná, kdo to pozoroval. Výzkumníci z univerzity KAUST v
          listopadu zveřejnili měření, podle kterého bylo u OpenAI, firmy za
          ChatGPT, i po načtení aktualizované stránky{" "}
          <a
            href="https://arxiv.org/html/2611.30546v1"
            target="_blank"
            rel="noopener"
            className={linkClass}
          >
            zhruba 60 % navazujících odpovědí zastaralých
          </a>
          . Testovali přes rozhraní pro vývojáře, ne přímo v aplikaci ChatGPT.
        </P>
        <P>
          Navíc se zákazník většinou nezeptá s adresou vašeho webu v ruce. Zeptá
          se „kolik stojí“ nebo „koho doporučíš“. Pak záleží na tom, co o vás má
          AI uložené a co najde jinde.{" "}
          <Link href="/field-notes/jak-funguje-ai-vyhledavani" className={linkClass}>
            Jak AI vyhledávání funguje, vysvětluji v průvodci.
          </Link>
        </P>
      </Section>

      <Section>
        <H2>Jak zjistíte, co o vás ChatGPT opravdu ví?</H2>
        <ol className="flex list-decimal flex-col gap-3 pl-5 marker:text-muted">
          <li className={listItemClass}>
            <strong className={strongClass}>Zeptejte se jako zákazník, bez adresy.</strong>{" "}
            Použijte nový chat v anonymním okně. Třeba: „Kolik stojí [služba] u
            [název firmy]?“
          </li>
          <li className={listItemClass}>
            <strong className={strongClass}>Pak dejte přesnou adresu.</strong>{" "}
            Požádejte o doslovnou citaci jedné věty, ne o shrnutí webu.
          </li>
          <li className={listItemClass}>
            <strong className={strongClass}>Porovnejte odpověď s webem.</strong>{" "}
            Hlavně ceny, názvy služeb, adresu a otevírací dobu.
          </li>
          <li className={listItemClass}>
            <strong className={strongClass}>Požádejte webaře o záznamy serveru.</strong>{" "}
            Ať v nich najde ChatGPT-User a čas vašeho testu. Nečekejte dlouho,
            já je například vidím jen za posledních 24 hodin.
          </li>
        </ol>

      </Section>

      <Section>
        <H2>Co test neukazuje</H2>
        <P>
          Byl to jeden web, jeden večer a jeden AI nástroj. Nedá se z něj říct,
          jak často ChatGPT sahá po uložené kopii, ani jak se chovají Perplexity
          nebo Google. Ukazuje jen, že se to stává a že to z odpovědi nepoznáte.
        </P>
      </Section>

      <Section>
        <H2>Co to znamená pro vaši firmu</H2>
        <WhatThisMeans
          heading={false}
          points={[
            <>
              Po změně cen nebo názvů služeb počítejte s tím, že{" "}
              <Link href="/field-notes/jak-budovat-ai-viditelnost-v-case" className={linkClass}>
                AI může ještě týdny uvádět ty staré
              </Link>
              .
            </>,
            <>
              Údaje neměňte jen na webu. Upravte zároveň{" "}
              <Link href="/field-notes/jak-ai-doporucuje-firmu-na-cisteni-fasad" className={linkClass}>
                Firmy.cz, profil na Googlu a další profily
              </Link>
              , aby si AI neměla odkud brát starou verzi.
            </>,
            "O nové načtení stránek požádejte v Google Search Console a Bing Webmaster Tools. Okamžitou změnu v AI to nezaručí, ale vyhledávače se o úpravě dozvědí dřív.",
            "Když AI napíše „prošla jsem váš web“, neberte to jako důkaz.",
          ]}
        />
      </Section>

      <Section>
        <H2>Časté otázky</H2>
        {faq.map((item) => (
          <div key={item.q}>
            <h3 className={h3Class}>{item.q}</h3>
            <P>{item.a}</P>
          </div>
        ))}
        <AuthorBox />
      </Section>
    </NoteArticle>
  );
}
