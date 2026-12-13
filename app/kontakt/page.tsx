import Image from "next/image";
import Link from "next/link";
import {
  BODY_ON_NAVY,
  CONSULTATION_HREF,
  CONSULTATION_PRICE,
  BTN_ON_NAVY_OUTLINE,
  H2_CLASS,
  H2_ON_NAVY,
  LABEL,
  LEAD,
  SECTION_Y,
  SectionLabel,
  WRAP,
} from "@/components/Ui";
import { ServiceHero } from "@/components/ServicePage";
import ConsultationForm from "@/components/ConsultationForm";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Kontakt — Eva Sezemská",
  description:
    "Nejste si jistí, jak vás vyhledávače a AI systémy vnímají? Domluvte si konzultaci, nebo napište přímo.",
  path: "/kontakt",
});

// Kontakt je sám výzvou, proto bez závěrečného „první krok“.
// Rytmus: úvod světlý s vizitkou, 01 béžová (formulář a co bude následovat), 02 navy (úvodní konzultace).

const LINK =
  "text-ink underline decoration-rule underline-offset-4 transition-colors duration-200 hover:decoration-ink";

const NEXT = [
  { n: "01", text: "Prohlédnu si vaši situaci a web." },
  { n: "02", text: "Ozvu se vám s tím, zda a jak vám mohu pomoci." },
  { n: "03", text: "Pokud dává spolupráce smysl, domluvíme další postup." },
];

// Vizitka: malý portrét a kontakty jako katalogový zápis
function ContactCard() {
  const rows: [string, React.ReactNode][] = [
    [
      "e-mail",
      <a key="e" href="mailto:sezemska@searchstrategy.cz" className={LINK}>
        sezemska@searchstrategy.cz
      </a>,
    ],
    [
      "sítě",
      <span key="s" className="flex flex-wrap gap-x-4">
        <a href="https://www.linkedin.com/in/eva-sezemska/" target="_blank" rel="noopener noreferrer" className={LINK}>
          LinkedIn
        </a>
        <a href="https://www.instagram.com/searchstrategy.cz/" target="_blank" rel="noopener noreferrer" className={LINK}>
          Instagram
        </a>
      </span>,
    ],
    ["místo", "Mladá Boleslav"],
    ["odpověď", "do 48 hodin v pracovní dny"],
  ];
  return (
    <div className="flex flex-col gap-6 border border-rule bg-paper-2 p-6 md:p-8">
      <div className="flex items-center gap-5">
        <Image
          src="/images/eva-sezemska-portret.webp"
          alt="Eva Sezemská, AI Search Strategist z Mladé Boleslavi"
          width={660}
          height={825}
          sizes="96px"
          className="size-20 flex-none object-cover object-top md:size-24"
        />
        <span className="flex flex-col gap-1">
          <span className="font-serif text-[24px] leading-[1.2] text-ink md:text-[28px]">Eva Sezemská</span>
          <span className={LABEL}>AI Search Strategist</span>
        </span>
      </div>
      <dl className="grid grid-cols-[76px_1fr] gap-x-5 border-t border-rule sm:grid-cols-[96px_1fr]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className={`border-b border-rule py-3.5 ${LABEL}`}>{k}</dt>
            <dd className="min-w-0 break-words border-b border-rule py-3.5 text-[15px] leading-[1.5] text-ink md:text-base">
              {v}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// Co bude následovat: svislá linka se třemi zastávkami
function NextSteps() {
  return (
    <div className="flex flex-col gap-8">
      <h2 className={H2_CLASS}>Co bude následovat</h2>
      <ol className="relative flex flex-col gap-8">
        <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-ink" />
        {NEXT.map((s, i) => (
          <li key={s.n} className="relative flex items-start gap-5">
            <span
              aria-hidden="true"
              className={`relative z-10 mt-1.5 size-[15px] flex-none rounded-full border-2 ${
                i === NEXT.length - 1 ? "border-gold bg-paper-2" : "border-ink bg-paper-2"
              }`}
            />
            <span className="flex flex-col gap-1">
              <span className={LABEL}>{s.n}</span>
              <span className="font-serif text-[22px] leading-[1.3] text-ink md:text-[24px]">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Kontakt() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Kontakt" }]}
        eyebrow="Kontakt"
        title="Začněme tím, co dnes nefunguje."
        aside={<ContactCard />}
      >
        <p className={LEAD}>
          Pokud nevíte, jestli vás AI doporučuje, nezačínejte novou reklamou
          ani dalším webem. Nejdřív zjistíme, jak to dnes je.
        </p>
      </ServiceHero>

      {/* 01 – formulář a co bude následovat */}
      <section className="bg-paper-2">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
          <SectionLabel>01 – napište mi</SectionLabel>
          <div className="grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,96px)] gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="[&>div]:bg-paper">
              <ConsultationForm variant="contact" />
            </div>
            <NextSteps />
          </div>
        </div>
      </section>

      {/* 02 – úvodní konzultace na navy */}
      <section className="bg-navy text-on-navy">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-7`}>
          <SectionLabel tone="navy">02 – úvodní konzultace</SectionLabel>
          <h2 className={H2_ON_NAVY}>Úvodní konzultace</h2>
          <p className={`${BODY_ON_NAVY} md:text-[20px]`}>
            Nejrychlejší cesta, jak začít — 60 minut na to, abychom společně
            zjistili, kde je problém a jaký další krok dává smysl.
          </p>
          <div className="mt-2 flex flex-col items-start gap-4">
            <Link href={CONSULTATION_HREF} className={BTN_ON_NAVY_OUTLINE}>
              Domluvit konzultaci
            </Link>
            <span className="font-mono text-[15px] tracking-[0.04em] text-gold-on-navy">{CONSULTATION_PRICE}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
