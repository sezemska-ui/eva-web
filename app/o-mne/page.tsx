import Image from "next/image";
import Link from "next/link";
import {
  BODY,
  BODY_ON_NAVY,
  FinalCta,
  H2_CLASS,
  LABEL,
  LEAD,
  SECTION_Y,
  SectionLabel,
  TEXT_LINK,
  TWO_COLS,
  WRAP,
} from "@/components/Ui";
import { Band, ServiceHero } from "@/components/ServicePage";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "O mně — Eva Sezemská",
  description:
    "Dívám se na vyhledávání z druhé strany. Eva Sezemská, AI Search Strategist — jak přemýšlím o AI viditelnosti firem.",
  path: "/o-mne",
});

// Osobní stránka: velký portrét, navy manifest, důkaz v číslech a vizitka jako katalogový zápis.
// Rytmus: úvod světlý, 01 navy, 02 béžová, 03 světlá, 04 béžová, 05 světlá, 06 béžová, 07 navy.

const CARD: [string, string][] = [
  ["jméno", "Eva Sezemská"],
  ["obor", "AI Search Strategist"],
  ["místo", "Mladá Boleslav"],
  ["zaměření", "AI vyhledávání · lokální vyhledávání · digitální entity · obsah · důvěryhodnost"],
  ["přístup", "nezávisle · strategicky · na základě důkazů"],
];

const CHAIN = [
  { word: "nalezená", note: "lze vás najít" },
  { word: "pochopená", note: "systémy chápou, kdo jste" },
  { word: "relevantní", note: "odpovídáte záměru" },
  { word: "důvěryhodná", note: "existují důkazy" },
  { word: "doporučovaná", note: "dostanete se mezi možnosti" },
];

const PRINCIPLES = [
  {
    n: "01",
    title: "Začínám testem",
    text: "Než cokoli navrhnu, zadám dotazy vašich zákazníků do ChatGPT, Perplexity a Přehledu od AI v Googlu a odpovědi uložím.",
  },
  {
    n: "02",
    title: "Hledám příčinu",
    text: "Proč vás AI nedoporučuje? Chybí jí informace, odporují si zdroje, nebo vás plete s někým jiným?",
  },
  {
    n: "03",
    title: "Určuji pořadí",
    text: "Dostanete jen kroky s největším dopadem, seřazené od nejdůležitějšího.",
  },
  {
    n: "04",
    title: "Ověřuji",
    text: "Po změnách test zopakuji a porovnám, jestli vás AI doporučuje častěji.",
  },
];

const CREDENTIALS: [string, string][] = [
  ["certifikace", "HubSpot AEO Fundamentals, 08/2026"],
  ["otestováno", "více než 500 analyzovaných odpovědí AI"],
  ["obory", "hotely a ubytování, řemeslné služby (čištění fasád), fotografie"],
];

// Vizitka: katalogový zápis o mně, mono popisky vlevo
function Card() {
  return (
    <dl className="mt-2 grid grid-cols-[88px_1fr] gap-x-5 border-t border-rule sm:grid-cols-[104px_1fr]">
      {CARD.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className={`border-b border-rule py-3 ${LABEL}`}>{k}</dt>
          <dd className="border-b border-rule py-3 text-[15px] leading-[1.5] text-ink md:text-base">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

// Portrét s tenkou zlatou linkou posunutou za fotkou
function Portrait() {
  return (
    <figure className="flex flex-col gap-3">
      <div className="relative mr-4 mt-4 sm:mr-6 sm:mt-6">
        <span aria-hidden="true" className="absolute -right-4 -top-4 bottom-4 left-4 border border-gold sm:-right-6 sm:-top-6 sm:bottom-6 sm:left-6" />
        <Image
          src="/images/portret-navy-sako.jpg"
          alt="Eva Sezemská, AI Search Strategist z Mladé Boleslavi, v tmavomodrém saku s notebookem"
          width={1717}
          height={2576}
          sizes="(max-width: 1024px) 100vw, 560px"
          priority
          className="relative aspect-[4/5] w-full object-cover object-[50%_30%]"
        />
      </div>
      <figcaption className={LABEL}>Eva Sezemská, Mladá Boleslav</figcaption>
    </figure>
  );
}

// Řetězec od nalezené po doporučovanou: linka se zastávkami (na mobilu svisle)
function Chain() {
  return (
    <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-5 md:gap-4">
      <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-ink md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto" />
      {CHAIN.map((c, i) => (
        <li key={c.word} className="relative flex items-start gap-4 md:flex-col md:gap-5">
          <span
            aria-hidden="true"
            className={`relative z-10 mt-1 size-[15px] flex-none rounded-full border-2 bg-paper-2 md:mt-0 ${
              i === CHAIN.length - 1 ? "border-gold bg-gold" : "border-ink"
            }`}
          />
          <span className="flex flex-col gap-1">
            <span className="font-serif text-[24px] leading-[1.2] text-ink md:text-[26px]">{c.word}</span>
            <span className="text-[15px] leading-[1.5] text-ink-2">{c.note}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function OMne() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "O mně" }]}
        eyebrow="O mně / Eva Sezemská, Mladá Boleslav"
        title="Dívám se na vyhledávání z druhé strany."
        aside={<Portrait />}
      >
        <p className={LEAD}>
          Zajímá mě okamžik, kdy zákazník ještě nehledá konkrétní firmu. Hledá
          odpověď.
        </p>
        <p className={LEAD}>
          V tu chvíli nerozhoduje jen pozice ve vyhledávání. Rozhoduje i to,
          jestli o vás AI ví dost na to, aby vás jmenovala.
        </p>
        <Card />
      </ServiceHero>

      {/* 01 – manifest na navy */}
      <section className="bg-navy text-on-navy">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-10`}>
          <SectionLabel tone="navy">01 – jak to vidím</SectionLabel>
          <h2 className="max-w-[18em] font-serif text-[38px] font-light leading-[1.1] tracking-[-0.01em] text-on-navy md:text-[56px] lg:text-[72px]">
            Když zákazník zná vaše jméno, je pozdě.
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-[clamp(48px,6vw,96px)]">
            <p className={BODY_ON_NAVY}>
              Pokud zákazník hledá přímo vaši firmu, už o vás pravděpodobně ví.
              Zajímavější je okamžik předtím — když hledá hotel, specialistu,
              řešení, když se ptá, koho by měl vybrat.
            </p>
            <p className="font-serif text-[24px] leading-[1.35] text-on-navy md:text-[28px]">
              A potom: koho mu vyhledávač doporučí? To je přesně moje území.
            </p>
          </div>
        </div>
      </section>

      {/* 02 – co dělám */}
      <section className="bg-paper-2">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-14`}>
          <div className="flex max-w-[760px] flex-col gap-6">
            <SectionLabel>02 – co vlastně dělám</SectionLabel>
            <h2 className={H2_CLASS}>Co vlastně dělám</h2>
            <p className={BODY}>
              Zjišťuji, jestli vás vyhledávače a AI najdou, správně pochopí
              a doporučí. A když ne, hledám, co jim v tom brání a co s tím udělat.
            </p>
          </div>
          <Chain />
        </div>
      </section>

      {/* 03 – důkaz v číslech */}
      <section>
        <div className={`${WRAP} ${SECTION_Y} ${TWO_COLS} items-center`}>
          <div className="flex flex-col gap-6">
            <SectionLabel>03 – z praxe</SectionLabel>
            <h2 className={H2_CLASS}>Dobrá pověst se do AI sama nepřenese.</h2>
            <p className={BODY}>
              Firma může mít roky zkušeností a stovky spokojených zákazníků,
              a AI o tom přesto nemusí vědět. Fotografku z Českého ráje, se
              kterou jsem pracovala, AI na začátku doporučila jen v 6 z 30
              dotazů a jednou ji zaměnila s jinou osobou.
            </p>
            <div className="flex items-end gap-6 border-y border-rule py-6 md:gap-10">
              <div className="flex flex-col gap-1">
                <span className={LABEL}>na začátku</span>
                <span className="font-serif text-[48px] font-light leading-none text-muted md:text-[64px]">
                  6<span className="text-[20px] md:text-[24px]"> z 30</span>
                </span>
              </div>
              <span aria-hidden="true" className="pb-3 font-serif text-[28px] text-muted">
                →
              </span>
              <div className="flex flex-col gap-1">
                <span className={LABEL}>po 31 dnech</span>
                <span className="font-serif text-[48px] font-light leading-none text-ink md:text-[64px]">
                  23<span className="text-[20px] md:text-[24px]"> z 30</span>
                </span>
              </div>
            </div>
            <p className={BODY}>
              AI potřebuje vaši pověst vidět: na webu, v recenzích, v katalozích
              a ve zmínkách na jiných webech. Hledám, kde chybí, a pomáhám ji
              doplnit. U fotografky to po 31 dnech bylo 23 z 30.
            </p>
            <Link href="/field-notes/vysledky-po-31-dnech" className={`self-start ${TEXT_LINK}`}>
              Případová studie: od záměny identity k 23 z 30 doporučení
            </Link>
          </div>
          <Image
            src="/images/zapisnik.jpg"
            alt="Eva Sezemská si při práci zapisuje poznámky do zápisníku"
            width={800}
            height={1200}
            sizes="(max-width: 768px) 100vw, 560px"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </section>

      {/* 04 – jak pracuji */}
      <section className="bg-paper-2">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-14`}>
          <div className="flex flex-col gap-6">
            <SectionLabel>04 – jak pracuji</SectionLabel>
            <h2 className={H2_CLASS}>Jak pracuji</h2>
          </div>
          <ol className="grid grid-cols-1 gap-x-[clamp(48px,6vw,96px)] md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.n} className="flex gap-6 border-t border-rule py-8 md:gap-8">
                <span className="font-serif text-[44px] font-light leading-none text-muted md:text-[56px]">{p.n}</span>
                <span className="flex flex-col gap-2 pt-1">
                  <h3 className="font-serif text-[24px] leading-[1.2] text-ink">{p.title}</h3>
                  <p className="text-[17px] leading-[1.65] text-ink-2">{p.text}</p>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 05 – nejsem agentura, certifikace */}
      <section>
        <div className={`${WRAP} ${SECTION_Y} ${TWO_COLS} items-start`}>
          <div className="flex flex-col gap-6">
            <SectionLabel>05 – osobně</SectionLabel>
            <h2 className="font-serif text-[38px] font-light leading-[1.1] tracking-[-0.01em] text-ink md:text-[52px] lg:text-[60px]">
              Nejsem agentura.
            </h2>
            <p className={BODY}>
              Na každé zakázce pracuji osobně a mluvíte přímo se mnou.
              Neprodávám balíčky služeb. Nejdřív zjistím, kde je problém,
              a teprve potom navrhnu, co dělat právě u vaší firmy.
            </p>
            <p className="border-l-2 border-gold pl-5 font-serif text-[22px] font-light leading-[1.4] text-ink md:text-[26px]">
              Každá firma má svůj digitální otisk, stejně jedinečný jako otisk
              prstu. Co funguje jedné, druhé pomoct nemusí. Proto se na každého
              klienta dívám zvlášť a v jednu chvíli dělám vždy jen jeden audit,
              aby nic neubíralo na výsledku ani na mém soustředění.
            </p>
          </div>
          <div className="flex flex-col gap-6 border border-rule bg-paper-2 p-6 md:mt-11 md:p-8">
            <dl className="flex flex-col">
              {CREDENTIALS.map(([k, v], i) => (
                <div key={k} className={`flex flex-col gap-1 py-4 ${i > 0 ? "border-t border-rule" : "pt-0"}`}>
                  <dt className={LABEL}>{k}</dt>
                  <dd className="text-base leading-[1.55] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-rule pt-5 text-[15px] leading-[1.65] text-ink-2">
              V srpnu 2026 jsem absolvovala certifikaci HubSpot AEO Fundamentals
              (ID 64bh5v4s), zaměřenou na optimalizaci pro odpovědi AI systémů.
            </p>
            <p className="text-[15px] leading-[1.65] text-ink-2">
              Tento obor bývá označovaný také jako GEO (Generative Engine
              Optimization) nebo AEO (Answer Engine Optimization) — souhrnně pro
              něj používám pojem SEO pro AI vyhledávání: práce na tom, aby vás
              AI systémy jako ChatGPT nebo Přehled od AI v Googlu jmenovaly ve
              svých odpovědích.
            </p>
          </div>
        </div>
      </section>

      {/* 06 – proč AI vyhledávání */}
      <Band
        tone="paper-2"
        label="06 – proč právě AI vyhledávání"
        title="Proč právě AI vyhledávání?"
        intro={
          <>
            <p className={BODY}>
              Protože se mění, kdo vybírá. Dřív Google ukázal deset odkazů
              a vybíral člověk. Dnes AI často vybere sama a člověku rovnou
              napíše pár jmen.
            </p>
            <p className={BODY}>
              Když jsem to začala zkoumat na konkrétních firmách, opakovalo se
              jedno: firma měla co nabídnout, ale AI o tom nevěděla dost.
              A to se dá změnit.
            </p>
          </>
        }
      >
        <Image
          src="/images/eva-sezemska-pri-praci.webp"
          alt="Eva Sezemská, AI Search Strategist z Mladé Boleslavi, pracuje u notebooku"
          width={1600}
          height={900}
          sizes="(max-width: 768px) 100vw, 560px"
          className="h-auto w-full"
        />
        <div className="flex flex-col gap-2 pt-2">
          <span className={LABEL}>z praxe</span>
          <p className="text-[17px] leading-[1.65] text-ink-2">
            Pozorování a případové studie z reálné práce s klienty.
          </p>
          <Link href="/field-notes" className={`self-start ${TEXT_LINK}`}>
            Prozkoumat zápisy z praxe
          </Link>
        </div>
      </Band>

      <FinalCta number="07" title="Chcete vědět, jak vás AI vidí dnes a proč je konkurence napřed?">
        Na úvodní konzultaci se podíváme, co o vás AI ví a kde začít.
      </FinalCta>
    </div>
  );
}
