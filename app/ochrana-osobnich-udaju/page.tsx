import { H2_CLASS, LABEL, LEAD, P, SECTION_Y, WRAP } from "@/components/Ui";
import { ServiceHero } from "@/components/ServicePage";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Ochrana osobních údajů | Eva Sezemská",
  description:
    "Zásady ochrany osobních údajů: jaké údaje Eva Sezemská shromažďuje, proč, jak dlouho je uchovává a jaká máte práva.",
  path: "/ochrana-osobnich-udaju",
});

const SECTIONS = ["Kdo je správcem údajů", "Jaké údaje shromažďuji a proč", "Právní základ zpracování", "Komu údaje předávám", "Jak dlouho údaje uchovávám", "Cookies", "Vaše práva"];

// Kotva z nadpisu: bez diakritiky, malá písmena, pomlčky
const anchor = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function PrivacyPolicy() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Ochrana osobních údajů" }]}
        eyebrow="zásady ochrany osobních údajů"
        title="Ochrana osobních údajů"
        facts={[
          ["správce", "Eva Sezemská, IČO 29800544"],
          ["kontakt", <a key="m" href="mailto:sezemska@searchstrategy.cz" className="underline decoration-rule underline-offset-[4px] hover:decoration-ink">sezemska@searchstrategy.cz</a>],
          ["platí od", "18. 11. 2026"],
        ]}
      >
        <p className={LEAD}>
          Tyto zásady popisují, jaké osobní údaje na searchstrategy.cz
          shromažďuji, proč, jak dlouho je uchovávám a jaká máte práva. Platí
          od 18. 11. 2026.
        </p>
      </ServiceHero>

      <section className="bg-paper-2">
        <div className={`${WRAP} ${SECTION_Y} grid grid-cols-1 gap-x-[clamp(40px,5vw,72px)] gap-y-10 lg:grid-cols-[240px_minmax(0,1fr)]`}>
          <nav aria-label="Obsah zásad" className="lg:sticky lg:top-28 lg:self-start">
            <p className={`mb-3 ${LABEL}`}>obsah</p>
            <ol className="flex flex-col border-t border-rule">
              {SECTIONS.map((t, i) => (
                <li key={t}>
                  <a href={`#${anchor(t)}`} className="grid min-h-11 grid-cols-[32px_1fr] items-baseline gap-2 border-b border-rule py-3 text-[16px] text-ink transition-colors duration-200 hover:text-ink-2">
                    <span className={LABEL}>{String(i + 1).padStart(2, "0")}</span>
                    <span>{t}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex min-w-0 max-w-[760px] flex-col gap-[clamp(48px,5vw,72px)]">

            <div id={anchor("Kdo je správcem údajů")} className="scroll-mt-28 border-t border-rule pt-6">
              <p className={`mb-3 ${LABEL}`}>01</p>
              <h2 className={`mb-5 ${H2_CLASS}`}>Kdo je správcem údajů</h2>
        <P>
          Správcem osobních údajů je Eva Sezemská, IČO 29800544. V otázkách
          ochrany osobních údajů mě můžete kontaktovat na e-mailu
          sezemska@searchstrategy.cz.
        </P>
            </div>

            <div id={anchor("Jaké údaje shromažďuji a proč")} className="scroll-mt-28 border-t border-rule pt-6">
              <p className={`mb-3 ${LABEL}`}>02</p>
              <h2 className={`mb-5 ${H2_CLASS}`}>Jaké údaje shromažďuji a proč</h2>
        <P>
          <span className="font-semibold text-ink">
            Konzultační formulář.
          </span>{" "}
          Když si přes web domluvíte konzultaci, ukládám jméno, e-mail,
          telefon (pokud ho uvedete), web firmy, navrhované termíny a text
          vaší zprávy. Používám je výhradně k tomu, abych vám
          odpověděla a domluvila se s vámi na dalším postupu.
        </P>
        <P>
          <span className="font-semibold text-ink">Vstupní dotazník.</span>{" "}
          Pokud vám po konzultaci pošlu vstupní dotazník a vyplníte ho,
          ukládám údaje o vaší firmě a kontaktní osobě (název firmy, jméno,
          e-mail, telefon, web) a vaše odpovědi na otázky o byznysu, cílech a
          technickém zázemí webu. Tyto údaje používám k přípravě návrhu
          spolupráce.
        </P>
        <P>
          <span className="font-semibold text-ink">
            Analytika návštěvnosti.
          </span>{" "}
          Web používá Google Analytics (GA4), který pomocí cookies
          zaznamenává anonymizovaná data o návštěvnosti (např. odkud
          návštěvníci přišli, jaké stránky si prohlédli). Tato data
          nepoužívám k identifikaci konkrétních osob.
        </P>
        <P>
          Web také používá Microsoft Clarity, který zaznamenává, jak
          návštěvníci stránky používají (pohyb myši, klikání, posouvání),
          a vytváří z toho anonymní záznamy a teplotní mapy. Obsah
          formulářových polí se nezaznamenává. Záznamy mi pomáhají najít
          místa, kde se návštěvníci na webu ztrácejí.
        </P>
            </div>

            <div id={anchor("Právní základ zpracování")} className="scroll-mt-28 border-t border-rule pt-6">
              <p className={`mb-3 ${LABEL}`}>03</p>
              <h2 className={`mb-5 ${H2_CLASS}`}>Právní základ zpracování</h2>
        <P>
          Údaje z konzultačního formuláře a vstupního dotazníku zpracovávám
          na základě vašeho souhlasu a za účelem jednání o uzavření smlouvy
          (čl. 6 odst. 1 písm. b) a a) GDPR). Analytiku návštěvnosti
          (Google Analytics a Microsoft Clarity) zpracovávám jen na základě
          vašeho souhlasu s cookies (čl. 6 odst. 1 písm. a) GDPR). Bez
          souhlasu se tyto nástroje nenačtou.
        </P>
            </div>

            <div id={anchor("Komu údaje předávám")} className="scroll-mt-28 border-t border-rule pt-6">
              <p className={`mb-3 ${LABEL}`}>04</p>
              <h2 className={`mb-5 ${H2_CLASS}`}>Komu údaje předávám</h2>
        <P>
          Údaje ze vstupního dotazníku ukládám kromě Google Sheets i do
          Notionu, kde si spravuji přehled klientů. Notion tak vystupuje
          jako zpracovatel osobních údajů. Data z Google Analytics zpracovává
          Google Ireland Limited, přičemž část dat může být přenášena na
          servery Google LLC v USA v rámci standardních smluvních doložek
          schválených Evropskou komisí. Data z Microsoft Clarity zpracovává
          Microsoft Ireland Operations Limited, přičemž část dat může být
          přenášena na servery Microsoft Corporation v USA v rámci
          standardních smluvních doložek. Údaje nikomu jinému neprodávám ani
          nepředávám k marketingovým účelům.
        </P>
            </div>

            <div id={anchor("Jak dlouho údaje uchovávám")} className="scroll-mt-28 border-t border-rule pt-6">
              <p className={`mb-3 ${LABEL}`}>05</p>
              <h2 className={`mb-5 ${H2_CLASS}`}>Jak dlouho údaje uchovávám</h2>
        <P>
          Údaje z formulářů uchovávám po dobu, kdy spolu jednáme o možné
          spolupráci, a pokud spolupráce vznikne, po celou dobu jejího
          trvání. Pokud ke spolupráci nedojde, nebo po jejím ukončení,
          uchovávám údaje ještě 3 roky kvůli případným právním nárokům, poté
          je bezpečně smažu.
        </P>
        <P>
          Záznamy návštěv v Microsoft Clarity se mažou po 30 dnech,
          souhrnná data (teplotní mapy, statistiky) po 13 měsících.
        </P>
            </div>

            <div id={anchor("Cookies")} className="scroll-mt-28 border-t border-rule pt-6">
              <p className={`mb-3 ${LABEL}`}>06</p>
              <h2 className={`mb-5 ${H2_CLASS}`}>Cookies</h2>
        <P>
          Analytické cookies se ukládají jen po kliknutí na „Přijmout“ v liště
          na webu:
        </P>
        <ul className="mt-3 flex flex-col gap-2 text-[15px] text-ink-2">
          <li>
            <span className="text-ink">_ga, _ga_*</span> (Google
            Analytics): rozlišení návštěvníků, platnost 2 roky.
          </li>
          <li>
            <span className="text-ink">_clck</span> (Microsoft Clarity):
            rozlišení návštěvníků, platnost 1 rok.
          </li>
          <li>
            <span className="text-ink">_clsk</span> (Microsoft Clarity):
            propojení stránek jedné návštěvy, platnost 1 den.
          </li>
        </ul>
        <P>
          Vaši volbu si web pamatuje v úložišti prohlížeče. Změnit ji můžete
          smazáním dat webu searchstrategy.cz v nastavení prohlížeče; lišta se
          pak zobrazí znovu.
        </P>
            </div>

            <div id={anchor("Vaše práva")} className="scroll-mt-28 border-t border-rule pt-6">
              <p className={`mb-3 ${LABEL}`}>07</p>
              <h2 className={`mb-5 ${H2_CLASS}`}>Vaše práva</h2>
        <P>
          Máte právo na přístup ke svým osobním údajům, jejich opravu nebo
          výmaz, omezení zpracování, přenositelnost údajů a právo vznést
          námitku proti zpracování. Souhlas s cookies můžete kdykoli odvolat
          smazáním dat webu v nastavení prohlížeče (viz Cookies). Pokud se domníváte, že vaše údaje
          zpracovávám v rozporu se zákonem, máte právo podat stížnost u
          Úřadu pro ochranu osobních údajů (uoou.cz).
        </P>
        <P>
          Pro uplatnění kteréhokoli z těchto práv mě kontaktujte na
          sezemska@searchstrategy.cz.
        </P>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
