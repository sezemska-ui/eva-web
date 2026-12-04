import Link from "next/link";
import Image from "next/image";
import {
  BTN_PRIMARY,
  BTN_SECONDARY,
  CONSULTATION_HREF,
  LABEL,
  TEXT_LINK,
  WRAP,
} from "@/components/Ui";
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

const CASE_STUDY_HREF = "/field-notes/vysledky-po-31-dnech";
// Přímý odkaz na profil firmy na Googlu s recenzemi
const GOOGLE_REVIEWS_HREF = "https://share.google/K6dCfHNYKXWieBgiI";

const H2 = "font-serif text-[32px] font-normal leading-[1.15] tracking-[-0.005em] text-ink md:text-[40px] lg:text-[48px]";
const BODY = "max-w-[34em] text-[18px] leading-[1.7] text-ink-2";
const SECTION_Y = "py-20 md:py-28 lg:py-40";
// Dvojice tlačítek, která nejsou vedle sebe: stejná šířka, na mobilu přes celý řádek
const PAIR_BTN = "w-full justify-center sm:w-auto sm:min-w-[19rem]";
// Navy sekce: nadpisy a text #EFE9DD, odstavce #BDB6A8, štítky #9C9586, linky #22385A
const H2_ON_NAVY = H2.replace("text-ink", "text-on-navy");
const BODY_ON_NAVY = BODY.replace("text-ink-2", "text-on-navy-2");
const LABEL_ON_NAVY = "font-mono text-[13px] tracking-[0.04em] text-on-navy-muted";
// Obrysové světlé tlačítko na navy: při najetí plné světlé pozadí s navy textem
const BTN_ON_NAVY_OUTLINE =
  "inline-flex min-h-12 items-center border border-on-navy bg-transparent px-7 py-4 text-base font-semibold leading-none tracking-[0.02em] text-on-navy transition-[background-color,color,transform] duration-150 ease-[var(--ease-out)] hover:bg-on-navy hover:text-navy active:scale-[0.97] motion-reduce:active:scale-100";
const TWO_COLS = "grid grid-cols-1 gap-x-[clamp(48px,6vw,96px)] gap-y-12 md:grid-cols-2";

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

export default function Home() {
  return (
    <div data-full-bleed>
      {/* HERO: varianta D — odpověď hned nahoře, vpravo ilustrace hledání */}
      <section
        className={`${WRAP} grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,88px)] gap-y-6 pb-[clamp(80px,9vw,128px)] md:gap-y-14 pt-[clamp(56px,7vw,104px)] lg:grid-cols-2`}
      >
        {/* Na mobilu se levý sloupec rozpustí (contents), aby šlo vyhledávání hned pod tlačítka a štítek až za něj */}
        <div className="contents md:flex md:flex-col md:gap-[26px]">
          <p className={`max-md:order-1 ${LABEL}`}>Eva Sezemská — AI Search Strategist, Mladá Boleslav</p>
          <h1 className="font-serif text-[36px] font-light max-md:order-2 md:text-[clamp(40px,5vw,64px)] leading-[1.08] tracking-[-0.01em] text-ink">
            Zjistím, jestli vás AI doporučuje zákazníkům, a&nbsp;ukážu, co změnit.
          </h1>
          <p className="max-w-[34em] text-[17px] leading-[1.7] text-ink-2 max-md:order-3 md:text-[clamp(18px,1.5vw,20px)]">
            Zákazníci se ptají ChatGPT a&nbsp;Googlu, koho si vybrat, a&nbsp;vaše jméno
            přitom neznají. Firma, která v&nbsp;odpovědi AI chybí, přichází
            o&nbsp;zákazníka dřív, než si otevře její web.
          </p>
          {/* Na mobilu jeden sloupec: popisek nad hodnotou */}
          <dl className="grid grid-cols-1 border-t border-rule max-md:order-6 max-md:mt-4 md:grid-cols-[minmax(104px,140px)_1fr] md:gap-x-5">
            {HERO_FACTS.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 border-b border-rule py-2.5 md:contents">
                <dt className={`md:border-b md:border-rule md:py-3.5 ${LABEL}`}>{k}</dt>
                <dd className="text-[15px] leading-[1.5] text-ink md:border-b md:border-rule md:py-3.5 md:text-base md:leading-[1.55]">{v}</dd>
              </div>
            ))}
          </dl>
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
          <SectionLabel tone="navy">01 — co říkají klienti z různých oborů</SectionLabel>
          <div className="grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,96px)] gap-y-14 lg:grid-cols-2">
            {/* Portrét přes celý sloupec, karta Zápis přesahuje jen spodní okraj fotky */}
            <div className="relative max-lg:max-w-[560px]">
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
                <p className={LABEL}>Případová studie — fotografka, Český ráj</p>
                <p className="mb-2.5 mt-3 font-serif text-[52px] font-light leading-none tracking-[-0.02em] text-ink sm:mt-3.5 sm:text-[72px]">
                  6 → 23
                </p>
                <p className="text-[15px] leading-[1.55] text-ink-2">
                  Doporučení ve 30 dotazech napříč třemi AI systémy, na začátku a&nbsp;po 31 dnech.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <Review
                quote="„Díky jejímu úsilí je můj web lépe dohledatelný…“"
                author="Michaela Čížková"
                meta="fotografka, Český ráj — recenze na Googlu"
                studyHref={CASE_STUDY_HREF}
              />
              <Review
                quote="„Dostali jsme naprosto skvělé výsledky.“"
                author="Lukáš Kaudl"
                meta="Přijedeme Umyjeme, čištění fasád — Audit AI viditelnosti"
                studyHref="/field-notes/jak-ai-doporucuje-firmu-na-cisteni-fasad"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 KDE SE ROZHODUJE */}
      <section className={`${WRAP} ${SECTION_Y} ${TWO_COLS} items-start`}>
        <div className="flex flex-col gap-6">
          <SectionLabel>02 — kde se rozhoduje</SectionLabel>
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
            <SectionLabel tone="navy">03 — test doporučení</SectionLabel>
            <h2 className={H2_ON_NAVY}>Co se stane, když zákazník nezná vaše jméno?</h2>
            <p className={BODY_ON_NAVY}>
              Tohle je skutečný výstup {TEST_TOOL} na běžný zákaznický dotaz — bez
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

      {/* 04 SLUŽBY */}
      <section className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
        <div className="flex max-w-[760px] flex-col gap-6">
          <SectionLabel>04 — SEO pro AI vyhledávání: jak vám mohu pomoci</SectionLabel>
          <h2 className={H2}>Každá spolupráce začíná rozhovorem.</h2>
          <p className={BODY}>Další kroky volíte podle toho, co vám dává smysl.</p>
        </div>
        <div>
          <ServicePath compact />
        </div>
        <div className="flex flex-col gap-5 border-t border-rule pt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
          <Link href={CONSULTATION_HREF} className={`${PAIR_BTN} ${BTN_PRIMARY}`}>
            Domluvit úvodní konzultaci
          </Link>
          <span className={LABEL}>60 min — 4&nbsp;500 Kč, odečte se z&nbsp;auditu</span>
          <Link href="/pro-koho" className={`sm:ml-auto ${PAIR_BTN} ${BTN_SECONDARY}`}>
            Pro koho pracuji
          </Link>
        </div>
      </section>

      {/* 05 Z PRAXE: navy, aby se střídala světlá a tmavá */}
      <section className="bg-navy text-on-navy">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
          <div className="flex max-w-[760px] flex-col gap-6">
            <SectionLabel tone="navy">05 — z praxe</SectionLabel>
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

      {/* 06 O AUTORCE */}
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
          <SectionLabel>06 — o autorce</SectionLabel>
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

      {/* 07 ZÁVĚREČNÁ VÝZVA */}
      <section className="bg-navy text-on-navy">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-7`}>
          <p className="font-mono text-[13px] tracking-[0.04em] text-on-navy-muted">07 — první krok</p>
          <h2 className="max-w-[16em] font-serif text-[36px] font-light leading-[1.12] tracking-[-0.01em] text-on-navy md:text-[48px] lg:text-[60px]">
            Otázka není, jestli jste online.
          </h2>
          <p className="max-w-[30em] font-serif text-[22px] leading-[1.4] text-on-navy-2 md:text-[28px]">
            Otázka je, jestli jste tou odpovědí, kterou AI dá vašemu zákazníkovi.
          </p>
          <div className="mt-4 flex flex-col items-start gap-4">
            <Link href={CONSULTATION_HREF} className={BTN_ON_NAVY_OUTLINE}>
              Domluvit úvodní konzultaci
            </Link>
            <span className="font-mono text-[15px] tracking-[0.04em] text-gold-on-navy">
              60 min — 4&nbsp;500 Kč, odečte se z&nbsp;auditu
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

// Štítek sekce se zlatou linkou, aby se sekce na mobilu vizuálně oddělily
function SectionLabel({ children, tone = "paper" }: { children: React.ReactNode; tone?: "paper" | "navy" }) {
  const navy = tone === "navy";
  return (
    <p className={`flex items-start gap-3 font-mono text-[13px] leading-[1.5] tracking-[0.04em] ${navy ? "text-on-navy-muted" : "text-muted"}`}>
      <span aria-hidden="true" className={`mt-[0.75em] h-px w-8 flex-none ${navy ? "bg-gold-on-navy" : "bg-gold"}`} />
      {children}
    </p>
  );
}

// Citace z recenze na Googlu: podpis, odkaz na studii a na celou recenzi
function Review({
  quote,
  author,
  meta,
  studyHref,
}: {
  quote: string;
  author: string;
  meta: string;
  studyHref: string;
}) {
  return (
    <figure className="flex flex-col gap-5 border border-rule bg-paper p-6 sm:p-8">
      <p className="text-[20px] leading-none tracking-[0.12em] text-gold-text" aria-label="Hodnocení 5 z 5 hvězdiček">
        ★★★★★
      </p>
      <blockquote className="font-serif text-[26px] leading-[1.3] text-ink md:text-[30px] lg:text-[34px]">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="flex flex-col gap-1 border-t border-rule pt-5">
        <span className="text-[17px] font-semibold text-ink">{author}</span>
        <span className={LABEL}>{meta}</span>
      </figcaption>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <Link href={studyHref} className={`py-3 text-base ${TEXT_LINK}`}>
          Přečíst případovou studii
        </Link>
        <a
          href={GOOGLE_REVIEWS_HREF}
          target="_blank"
          rel="noopener"
          className="py-3 text-base font-medium text-ink-2 underline decoration-rule underline-offset-[6px] hover:text-ink hover:decoration-ink"
        >
          Celá recenze na Googlu
        </a>
      </div>
    </figure>
  );
}
