import Link from "next/link";
import Image from "next/image";
import {
  BODY,
  BODY_ON_NAVY,
  BTN_ON_NAVY_OUTLINE,
  BTN_PRIMARY,
  BTN_SECONDARY,
  CatalogFacts,
  CONSULTATION_HREF,
  CONSULTATION_PRICE,
  FinalCta,
  H2_CLASS as H2,
  H2_ON_NAVY,
  LABEL,
  LABEL_ON_NAVY,
  SECTION_Y,
  SectionLabel,
  TWO_COLS,
  WRAP,
} from "@/components/Ui";
import FaqItem from "@/components/FaqItem";
import { FAQJsonLd } from "@/components/Seo";
import ReviewCard from "@/components/ReviewCard";
import RecommendationTest, {
  TEST_COUNT,
  TEST_QUERY,
  TEST_RECORDED,
  TEST_TOOL,
} from "@/components/RecommendationTest";
import ServicePath from "@/components/ServicePath";
import HeroSearch from "@/components/HeroSearch";
import NoteList from "@/components/NoteList";
import { latestNotes } from "@/lib/fieldNotes";
import { AUDIT_VIDEO, auditVideoSchema } from "@/lib/auditVideo";

const CASE_STUDY_HREF = "/field-notes/vysledky-po-31-dnech";
// Dvojice tlačítek, která nejsou vedle sebe: stejná šířka, na mobilu přes celý řádek
const PAIR_BTN = "w-full justify-center sm:w-auto sm:min-w-[19rem]";

// Katalogový štítek v úvodu: pro koho, co dostanete, doložený výsledek, první krok
const HERO_FACTS: [string, React.ReactNode][] = [
  ["pro koho", "Ubytování, řemesla, místní služby a B2B firmy"],
  ["co dostanete", "Kde vás AI doporučuje, kde vás nahrazuje konkurence a proč. Plán změn seřazený podle priorit."],
  [
    "doložený výsledek",
    <>
      <span className="font-serif text-[22px]">6 → 23</span> doporučení ve 30 dotazech za 31 dní, fotografka z Českého ráje
    </>,
  ],
  ["první krok", "Úvodní konzultace, 60 minut, 4 500 Kč. Cena se odečte z auditu."],
];

// Skutečné dotazy z testů pro klienty (viz Z praxe)
const queries = [
  { q: "Chceme s dětmi na víkend do Českého ráje. Doporuč nám ubytování.", obor: "ubytování" },
  { q: "Cena nehraje roli. Kam bys nás poslal?", obor: "ubytování" },
  { q: "Doporuč mi ověřenou firmu na čištění fasády.", obor: "čištění fasád" },
  { q: "Je tahle firma spolehlivá?", obor: "čištění fasád" },
];

// Co klient v aplikaci z auditu najde
const AUDIT_GETS: [string, string][] = [
  ["Kde jste silní", "Na které dotazy vás ChatGPT, Google a Perplexity už doporučují a z čeho o vás vědí."],
  ["Kde vás konkurence předbíhá", "Které firmy AI jmenuje místo vás a čím ji přesvědčily, že jsou lepší volba."],
  ["Jestli vám AI důvěřuje", "Jestli o vás AI ví správné údaje, nebo si vás plete s někým jiným a domýšlí si."],
  [
    "Konkrétní úpravy podle priority",
    "Například přidat na web sekci O nás nebo sjednotit názvy služeb na Firmy.cz a v Profilu firmy na Googlu. Hotové kroky si v aplikaci odškrtáváte.",
  ],
  ["Vlastní seznam pro webaře", "Technické úpravy sepsané zvlášť, aby jim webař rozuměl. Stačí mu ho přeposlat."],
];

// Časté otázky: zkrácené odpovědi z /faq a ze stránky auditu. Ceny a termíny musí sedět s nimi.
const HOME_FAQ: { q: string; lead: string; text: string }[] = [
  {
    q: "Jak zjistím, jestli mě AI doporučuje?",
    lead: "Zeptejte se Googlu nebo ChatGPT tak, jak by se ptal váš zákazník, ale bez názvu vaší firmy.",
    text: "Odpojte se od firemní wifi, zapněte anonymní režim a zakažte přístup k GPS. Dotaz klidně opakujte v novém chatu. Pokud se neobjevíte, zeptejte se: „Proč jsi mi nedoporučil/a [název firmy]?“",
  },
  {
    q: "Co je GEO a AEO?",
    lead: "GEO a AEO jsou jiné názvy pro SEO pro AI vyhledávání: práci na tom, aby vás AI jmenovala ve svých odpovědích.",
    text: "GEO znamená Generative Engine Optimization, AEO Answer Engine Optimization. Klasické SEO řeší, na kolikáté pozici jste ve výsledcích vyhledávání. GEO a AEO řeší, jestli vás AI v odpovědi vůbec jmenuje a jestli o vás říká správné věci.",
  },
  {
    q: "Kolik stojí audit AI viditelnosti?",
    lead: "Obvykle 20 000–40 000 Kč podle velikosti firmy a webu.",
    text: "Živnostníci a malé firmy jsou u spodní hranice, hotely s vícejazyčným webem nebo firmy s více provozovnami u horní. Přesnou cenu řeknu po úvodní konzultaci a cenu konzultace z auditu odečtu.",
  },
  {
    q: "Jak dlouho audit trvá?",
    lead: "Obvykle do 15 pracovních dnů od potvrzení.",
    text: "Přístupy do webu nepotřebuji, vycházím z veřejně dostupných zdrojů. Pokud mi zpřístupníte Search Console a analytiku, prověřím i indexaci a návštěvnost. Váš čas zabere úvodní konzultace a hodinové projití výsledků.",
  },
];

export default function Home() {
  return (
    <div data-full-bleed>
      {/* HERO: varianta D — odpověď hned nahoře, vpravo ilustrace hledání */}
      <section
        className={`${WRAP} grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,88px)] gap-y-6 pb-[clamp(80px,9vw,128px)] md:gap-y-14 pt-[clamp(56px,7vw,104px)] lg:grid-cols-2`}
      >
        {/* Na mobilu se levý sloupec rozpustí (contents), aby šlo vyhledávání hned pod tlačítka a štítek až za něj */}
        <div className="contents md:flex md:flex-col md:gap-[26px]">
          <p className={`max-md:order-1 ${LABEL}`}>Eva Sezemská – AI Search Strategist, Mladá Boleslav</p>
          <h1 className="font-serif text-[36px] font-light max-md:order-2 md:text-[clamp(40px,5vw,64px)] leading-[1.08] tracking-[-0.01em] text-ink">
            Zjistím, jestli vás AI doporučuje zákazníkům, a&nbsp;ukážu, co změnit.
          </h1>
          <p className="max-w-[34em] text-[17px] leading-[1.7] text-ink-2 max-md:order-3 md:text-[clamp(18px,1.5vw,20px)]">
            Zákazníci se ptají ChatGPT a&nbsp;Googlu, koho si vybrat, a&nbsp;vaše jméno
            přitom neznají. Firma, která v&nbsp;odpovědi AI chybí, přichází
            o&nbsp;zákazníka dřív, než si otevře její web.
          </p>
          {/* Na mobilu jeden sloupec: popisek nad hodnotou */}
          <CatalogFacts rows={HERO_FACTS} className="max-md:order-6 max-md:mt-4" />
          {/* Obě tlačítka stejně široká: na mobilu přes celou šířku, jinak podle delšího */}
          <div className="mt-1 grid grid-cols-1 gap-3 max-md:order-4 sm:w-fit sm:grid-cols-2 sm:gap-4">
            <Link href={CONSULTATION_HREF} className={`justify-center ${BTN_PRIMARY}`}>
              Domluvit úvodní konzultaci
            </Link>
            <Link href={CASE_STUDY_HREF} className={`justify-center ${BTN_SECONDARY}`}>
              Přečíst případovou studii
            </Link>
          </div>
        </div>
        <div className="max-md:order-5 max-md:mt-4">
          <HeroSearch />
        </div>
      </section>

      {/* 01 DŮKAZY: výsledek případové studie a recenze klientů */}
      <section className="bg-navy text-on-navy">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
          <SectionLabel tone="navy">01 – co říkají klienti z různých oborů</SectionLabel>
          <div className="grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,96px)] gap-y-14 lg:grid-cols-2">
            {/* Portrét přes celý sloupec, karta Zápis přesahuje jen spodní okraj fotky */}
            <div className="relative max-lg:max-w-[560px] lg:sticky lg:top-28">
              <Image
                src="/images/portret-navy-sako.jpg"
                alt="Eva Sezemská, AI Search Strategist z Mladé Boleslavi"
                width={1717}
                height={2576}
                sizes="(max-width: 600px) 100vw, 600px"
                className="block aspect-[4/5] w-full object-cover"
              />
              {/* Karta Zápis: jediný prvek se stínem */}
              <div className="relative -mt-16 ml-auto mr-4 w-[80%] border border-rule bg-paper p-5 shadow-[0_20px_50px_rgba(11,23,38,0.10)] sm:-mt-20 sm:mr-6 sm:w-[min(340px,72%)] sm:p-6">
                <p className={LABEL}>Případová studie – fotografka, Český ráj</p>
                <p className="mb-2.5 mt-3 font-serif text-[52px] font-light leading-none tracking-[-0.02em] text-ink sm:mt-3.5 sm:text-[72px]">
                  6 → 23
                </p>
                <p className="text-[15px] leading-[1.55] text-ink-2">
                  Doporučení ve 30 dotazech napříč třemi AI systémy, na začátku a&nbsp;po 31 dnech.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <ReviewCard
                quote="„Díky jejímu úsilí je můj web lépe dohledatelný…“"
                author="Michaela Čížková"
                meta="fotografka, Český ráj – recenze na Googlu"
                studyHref={CASE_STUDY_HREF}
              />
              <ReviewCard
                quote="„Dostali jsme naprosto skvělé výsledky.“"
                author="Lukáš Kaudl"
                meta="Přijedeme Umyjeme, čištění fasád – Audit AI viditelnosti"
                studyHref="/field-notes/jak-ai-doporucuje-firmu-na-cisteni-fasad"
              />
              <ReviewCard
                quote="„Paní Sezemská šla skutečně do hloubky, prověřila úplně vše a výsledek byl obrovským přínosem.“"
                author="Jan Vrábel"
                meta="Audit AI viditelnosti"
                googleLabel="Další recenze na Googlu"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 KDE SE ROZHODUJE */}
      <section className={`${WRAP} ${SECTION_Y} ${TWO_COLS} items-start`}>
        <div className="flex flex-col gap-6">
          <SectionLabel>02 – kde se rozhoduje</SectionLabel>
          <h2 className={H2}>Vaši zákazníci vás nehledají vždy jménem.</h2>
          <p className={BODY}>
            Tohle jsou skutečné dotazy z&nbsp;mých testů pro klienty. AI na ně
            odpoví jmény konkrétních podniků. Kdo mezi nimi chybí, přijde
            o&nbsp;zákazníka dřív, než si otevře jeho web.
          </p>
        </div>
        <ul className="flex flex-col gap-3">
          {queries.map(({ q, obor }) => (
            <li key={q} className="flex flex-col gap-2 border-l-2 border-gold bg-paper-2 px-5 py-4 md:px-6 md:py-5">
              <span className="font-mono text-[12px] tracking-[0.04em] text-muted">{obor}</span>
              <span className="font-serif text-[21px] leading-[1.3] text-ink md:text-[25px]">„{q}“</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 03 TEST DOPORUČENÍ: navy, karta testu zůstává světlá */}
      <section className="bg-navy text-on-navy">
        <div className={`${WRAP} ${SECTION_Y} ${TWO_COLS} items-start`}>
          <div className="flex flex-col gap-6">
            <SectionLabel tone="navy">03 – test doporučení</SectionLabel>
            <h2 className={H2_ON_NAVY}>Co se stane, když zákazník nezná vaše jméno?</h2>
            <p className={BODY_ON_NAVY}>
              Tohle je skutečný výstup {TEST_TOOL} na běžný zákaznický dotaz, bez
              jména jakékoli konkrétní firmy, jen s&nbsp;popisem toho, co člověk hledá.
            </p>
            <dl className="mt-4 grid grid-cols-[110px_1fr] items-baseline gap-4 border-t border-rule-navy pt-7 sm:grid-cols-[140px_1fr]">
              <dt className={LABEL_ON_NAVY}>dotaz</dt>
              <dd className="text-[18px] text-on-navy">{TEST_QUERY}</dd>
              <dt className={LABEL_ON_NAVY}>nástroj</dt>
              <dd>
                <span className="inline-block border border-rule-navy px-2.5 py-1 font-mono text-[13px] text-on-navy-2">
                  {TEST_TOOL}
                </span>
              </dd>
              <dt className={LABEL_ON_NAVY}>zapsala</dt>
              <dd className="font-mono text-[15px] text-on-navy">{TEST_RECORDED}</dd>
              <dt className={LABEL_ON_NAVY}>doporučeno</dt>
              <dd className="font-mono text-[15px] text-on-navy">{TEST_COUNT} podniků</dd>
            </dl>
            <p className={LABEL_ON_NAVY}>Stav k&nbsp;datu zápisu. Odpovědi AI se mění.</p>
          </div>
          <RecommendationTest />
        </div>
      </section>

      {/* 04 CO DOSTANETE Z AUDITU: ukázka aplikace před cenou, světlá po navy testu */}
      <section className="bg-paper-2">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
          <div className="flex max-w-[760px] flex-col gap-6">
            <SectionLabel>04 – co dostanete z auditu</SectionLabel>
            <h2 className={H2}>Co dostanete z&nbsp;auditu? Ne jen PDF, ale vlastní aplikaci.</h2>
            <p className={BODY}>
              Z&nbsp;auditu budete přesně vědět, co udělat, aby vás AI pochopila
              a&nbsp;mohla doporučit. Žádné obecné rady: u&nbsp;každého zjištění
              uvidíte, z&nbsp;čeho vychází a&nbsp;co s&nbsp;ním máte udělat.
            </p>
          </div>
          <div className="grid grid-cols-1 items-start gap-x-[clamp(40px,5vw,72px)] gap-y-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <figure className="flex flex-col gap-4">
              <video
                controls
                muted
                playsInline
                preload="none"
                poster={AUDIT_VIDEO.poster}
                aria-label="Video: ukázka webové aplikace s výsledky auditu AI viditelnosti"
                className="aspect-video w-full border border-rule bg-navy"
              >
                <source src={AUDIT_VIDEO.src} type="video/mp4" />
              </video>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(auditVideoSchema) }}
              />
              <figcaption className={LABEL}>
                Ukázková verze, 58&nbsp;s bez zvuku. Firma i&nbsp;data jsou vymyšlené, struktura je stejná jako u&nbsp;skutečného auditu.
              </figcaption>
            </figure>
            <ol className="border-t border-rule">
              {AUDIT_GETS.map(([title, text], i) => (
                <li key={title} className="grid grid-cols-[36px_minmax(0,1fr)] gap-x-3 border-b border-rule py-5">
                  <span className={`pt-1 ${LABEL}`}>{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-serif text-[21px] font-normal leading-[1.3] text-ink">{title}</h3>
                    <p className="text-[16px] leading-[1.6] text-ink-2">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-5 border-t border-rule pt-10 sm:flex-row sm:items-center sm:gap-x-8">
            <p className="max-w-[34em] font-serif text-[22px] leading-[1.4] text-ink md:text-[24px]">
              Po auditu nehádáte. Víte, co udělat jako první, co předat webaři a&nbsp;co si ohlídat sami.
            </p>
            <Link href="/sluzby/ai-search-visibility-audit" className={`sm:ml-auto ${PAIR_BTN} ${BTN_SECONDARY}`}>
              Co všechno audit obsahuje
            </Link>
          </div>
        </div>
      </section>

      {/* 05 SLUŽBY */}
      <section className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
        <div className="flex max-w-[760px] flex-col gap-6">
          <SectionLabel>05 – SEO pro AI vyhledávání: jak vám mohu pomoci</SectionLabel>
          <h2 className={H2}>Služby a&nbsp;ceny: každá spolupráce začíná rozhovorem.</h2>
          <p className={BODY}>Další kroky volíte podle toho, co vám dává smysl.</p>
        </div>
        <div>
          <ServicePath compact />
        </div>
        <div className="flex flex-col gap-5 border-t border-rule pt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          <Link href={CONSULTATION_HREF} className={`${PAIR_BTN} ${BTN_PRIMARY}`}>
            Domluvit úvodní konzultaci
          </Link>
          <span className={LABEL}>{CONSULTATION_PRICE}</span>
          <Link href="/pro-koho" className={`sm:ml-auto ${PAIR_BTN} ${BTN_SECONDARY}`}>
            Pro koho pracuji
          </Link>
        </div>
      </section>

      {/* 06 Z PRAXE: navy, aby se střídala světlá a tmavá */}
      <section className="bg-navy text-on-navy">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
          <div className="flex max-w-[760px] flex-col gap-6">
            <SectionLabel tone="navy">06 – z praxe</SectionLabel>
            <h2 className={H2_ON_NAVY}>Co jsem zjistila u&nbsp;firem jako je ta vaše</h2>
            <p className={BODY_ON_NAVY}>Skutečné testy a&nbsp;výsledky z&nbsp;ubytování, řemesel a&nbsp;služeb.</p>
          </div>
          <NoteList notes={latestNotes(3)} tone="navy" />
          <div>
            <Link href="/field-notes" className={BTN_ON_NAVY_OUTLINE}>
              Všechny zápisy z praxe
            </Link>
          </div>
        </div>
      </section>

      {/* 07 O AUTORCE */}
      <section className={`${WRAP} ${SECTION_Y} ${TWO_COLS} items-center`}>
        <Image
          src="/images/zapisnik.jpg"
          alt="Eva Sezemská, AI Search Strategist z Mladé Boleslavi, zapisuje do zápisníku poznámky z testování odpovědí AI"
          width={800}
          height={1200}
          sizes="(max-width: 768px) 100vw, 560px"
          className="block aspect-[3/2] w-full object-cover"
        />
        <div className="flex flex-col gap-6">
          <SectionLabel>07 – o autorce</SectionLabel>
          <h2 className={H2}>S&nbsp;kým budete mluvit</h2>
          <p className={BODY}>
            Jsem Eva Sezemská, AI Search Strategist z&nbsp;Mladé Boleslavi.
            Na každé zakázce pracuji osobně: testy dělám sama a&nbsp;výsledky
            vám vysvětlím bez odborných slov.
          </p>
          <div>
            <Link href="/o-mne" className={BTN_SECONDARY}>
              Jak pracuji a&nbsp;s&nbsp;kým
            </Link>
          </div>
        </div>
      </section>

      {/* 08 ČASTÉ OTÁZKY */}
      <section className="bg-paper-2">
        <FAQJsonLd items={HOME_FAQ.map(({ q, lead, text }) => ({ q, a: `${lead} ${text}` }))} />
        <div className={`${WRAP} ${SECTION_Y} ${TWO_COLS} items-start`}>
          <div className="flex flex-col gap-6">
            <SectionLabel>08 – časté otázky</SectionLabel>
            <h2 className={H2}>Časté otázky</h2>
            <div>
              <Link href="/faq" className={BTN_SECONDARY}>
                Všechny otázky
              </Link>
            </div>
          </div>
          <div className="border-t border-rule">
            {HOME_FAQ.map(({ q, lead, text }, i) => (
              <FaqItem key={q} n={String(i + 1).padStart(2, "0")} q={q} lead={lead}>
                <p className="max-w-[60ch] text-[16px] leading-[1.7] text-ink-2">{text}</p>
              </FaqItem>
            ))}
          </div>
        </div>
      </section>

      {/* 09 ZÁVĚREČNÁ VÝZVA */}
      <FinalCta number="09" title="Otázka není, jestli jste online.">
        Otázka je, jestli jste tou odpovědí, kterou AI dá vašemu zákazníkovi.
      </FinalCta>
    </div>
  );
}
