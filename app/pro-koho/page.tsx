import Image from "next/image";
import Link from "next/link";
import {
  BODY,
  BODY_ON_NAVY,
  FinalCta,
  H2_CLASS,
  H2_ON_NAVY,
  LABEL,
  LABEL_ON_NAVY,
  LEAD,
  SECTION_Y,
  SectionLabel,
  TWO_COLS,
  WRAP,
} from "@/components/Ui";
import { Band, CatalogList, ServiceHero } from "@/components/ServicePage";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Pro koho — Eva Sezemská",
  description:
    "Pro ubytování, řemesla a místní služby z Mladé Boleslavi, Českého ráje i odjinud, které chtějí být mezi doporučenými, když se zákazník zeptá vyhledávače nebo AI, koho si má vybrat.",
  path: "/pro-koho",
});

type GroupLink = { label: string; href: string };

// Typická situace je rozdělená na tři části, aby oko padlo nejdřív na otázku zákazníka:
// who (kdo se ptá, malým písmem), ask (velký citát), rest (pokračování odstavce)
const groups: {
  n: string;
  id: string;
  label: string;
  title: string;
  who?: string;
  ask: string;
  rest: string;
  find: string[];
  caseLink?: GroupLink;
  start: GroupLink[];
  price: string;
  priceNote: string;
  tone: "paper-2" | "navy";
}[] = [
  {
    n: "01",
    id: "ubytovani",
    label: "ubytování",
    title: "Ubytování a hotely",
    who: "Host napíše",
    ask: "„chceme s dětmi na víkend do Českého ráje, doporuč nám ubytování“.",
    rest: "AI odpoví několika jmény a ke každému přidá vlastní popis. V mém testu dávala párům hlavně hotely, rodinám penziony, a občas se spletla v tom, komu je podnik určený.",
    find: [
      "ke kterému typu hosta vás AI řadí",
      "co o vás píše a jestli to sedí",
      "odkud to bere: web, Google, portály, recenze",
    ],
    caseLink: {
      label: "Páry dostanou hotel, rodiny penzion: 30 odpovědí AI z Českého ráje",
      href: "/field-notes/ai-ubytovani-cesky-raj-pary-a-rodiny",
    },
    price: "20 000–30 000 Kč",
    priceNote: "audit obvykle",
    start: [{ label: "Audit AI viditelnosti", href: "/sluzby/ai-search-visibility-audit" }],
    tone: "paper-2",
  },
  {
    n: "02",
    id: "remesla",
    label: "řemesla a služby",
    title: "Řemesla a místní služby",
    who: "Zákazník napíše",
    ask: "„doporuč mi ověřenou firmu na čištění fasády“,",
    rest: "nebo se rovnou zeptá „je tahle firma spolehlivá?“. Odpověď se skládá z map, recenzí, katalogů a vašeho webu. Stačí, aby si tyto zdroje protiřečily, a doporučení dostane někdo jiný.",
    find: [
      "jestli vás AI doporučí, když se zákazník ptá na vaši službu",
      "kde si mapy, recenze, katalogy a web protiřečí",
      "co sjednotit, aby všude stálo totéž",
    ],
    caseLink: {
      label: "Jak AI vyhledávače doporučují firmu na čištění fasád",
      href: "/field-notes/jak-ai-doporucuje-firmu-na-cisteni-fasad",
    },
    price: "20 000–40 000 Kč",
    priceNote: "audit obvykle, podle počtu služeb a lokalit",
    start: [
      { label: "Audit AI viditelnosti", href: "/sluzby/ai-search-visibility-audit" },
      { label: "Budování důvěryhodnosti", href: "/sluzby/digital-authority" },
    ],
    tone: "navy",
  },
  {
    n: "03",
    id: "osobni-znacky",
    label: "osobní značky",
    title: "Živnostníci a osobní značky",
    ask: "Vaší značkou je vaše jméno, třeba jako fotografka nebo poradce.",
    rest: "AI vás ale může zaměnit s někým jiným, nebo neví, čím se živíte a kde působíte.",
    find: [
      "jestli si vás AI neplete s někým jiným",
      "jestli ví, čím se živíte a kde působíte",
      "jaké důkazy o vás chybí mimo váš web",
    ],
    caseLink: {
      label: "Jak AI zaměnila identitu mé klientky",
      href: "/field-notes/proc-ai-zamenila-identitu",
    },
    price: "kolem 20 000 Kč",
    priceNote: "audit obvykle",
    start: [{ label: "Úvodní konzultace (60 minut)", href: "/sluzby/strategicka-konzultace" }],
    tone: "paper-2",
  },
];

const notFor = [
  {
    title: "Pro firmy, které chtějí garanci první pozice nebo výsledek do týdne.",
    text: "Viditelnost v AI se buduje a ověřuje měřením v čase.",
  },
  { title: "Pro ty, kdo hledají správu reklamních kampaní.", text: "Placenou reklamu nedělám." },
  {
    title: "Pro firmy, které nechtějí na webu ani v profilech nic měnit.",
    text: "Strategie bez implementace nic nezmění.",
  },
];

const linkClass =
  "text-ink underline decoration-rule underline-offset-4 transition-colors duration-200 hover:decoration-ink";
const linkClassNavy =
  "text-on-navy underline decoration-on-navy-muted underline-offset-4 transition-colors duration-200 hover:decoration-on-navy";

// Rozcestník v úvodu: tři skupiny jako velké řádky s odkazem na svou sekci
function GroupIndex() {
  return (
    <nav aria-label="Skupiny klientů" className="mt-4">
      <ul className="border-b border-rule">
        {groups.map((g) => (
          <li key={g.id}>
            <a
              href={`#${g.id}`}
              className="group flex items-baseline gap-5 border-t border-rule py-4 text-ink transition-colors duration-200 hover:text-ink-2"
            >
              <span className={LABEL}>{g.n}</span>
              <span className="font-serif text-[22px] leading-[1.25] md:text-[26px]">{g.title}</span>
              <span
                aria-hidden="true"
                className="ml-auto text-muted transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              >
                ↓
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Dotaz zákazníka jako okno vyhledávání v AI: kdo píše, dotaz a blikající kurzor jako ve znaku ES|
function AskBox({ who, ask, navy }: { who: string; ask: string; navy: boolean }) {
  return (
    <figure
      className={`flex flex-col gap-4 border p-6 md:p-8 ${navy ? "border-rule-navy bg-navy-2" : "border-rule bg-paper"}`}
    >
      <figcaption className={navy ? LABEL_ON_NAVY : LABEL}>{who}</figcaption>
      <blockquote
        className={`font-serif text-[24px] font-light leading-[1.3] md:text-[clamp(26px,2.4vw,32px)] ${navy ? "text-on-navy" : "text-ink"}`}
      >
        {ask}
        <span aria-hidden="true" className={`es-cursor ${navy ? "!bg-gold-on-navy" : ""}`} />
      </blockquote>
    </figure>
  );
}

// Katalogová karta vpravo: co zjistíte, kde začít a výraznější orientační cena
function FactsCard({
  rows,
  price,
  priceNote,
  navy,
}: {
  rows: [string, React.ReactNode][];
  price: string;
  priceNote: string;
  navy: boolean;
}) {
  const label = navy ? LABEL_ON_NAVY : LABEL;
  const rule = navy ? "border-rule-navy" : "border-rule";
  return (
    <dl className={`flex flex-col border p-6 md:mt-11 md:p-8 ${rule} ${navy ? "bg-navy-2" : "bg-paper"}`}>
      {rows.map(([k, v], i) => (
        <div key={k} className={`flex flex-col gap-1 py-4 ${i > 0 ? `border-t ${rule}` : "pt-0"}`}>
          <dt className={label}>{k}</dt>
          <dd className={`text-[15px] leading-[1.55] md:text-base ${navy ? "text-on-navy" : "text-ink"}`}>{v}</dd>
        </div>
      ))}
      <div className={`flex flex-col gap-1 border-t pt-5 ${rule}`}>
        <dt className={label}>orientační cena</dt>
        <dd className="flex flex-col gap-1">
          <span className={`font-serif text-[24px] leading-[1.25] md:text-[28px] ${navy ? "text-on-navy" : "text-ink"}`}>{price}</span>
          <span className={`text-[14px] ${navy ? "text-on-navy-muted" : "text-muted"}`}>{priceNote}</span>
        </dd>
      </div>
    </dl>
  );
}

function Group({ g }: { g: (typeof groups)[number] }) {
  const navy = g.tone === "navy";
  const link = navy ? linkClassNavy : linkClass;
  // Prostřední skupina má strany prohozené, aby se sekce neopakovaly stejně
  const flip = navy;
  return (
    <section id={g.id} className={`scroll-mt-16 ${navy ? "bg-navy" : "bg-paper-2"}`}>
      <div className={`${WRAP} ${SECTION_Y} ${TWO_COLS} items-start`}>
        <div className={`flex max-w-[760px] flex-col gap-6 ${flip ? "md:order-2" : ""}`}>
          <SectionLabel tone={navy ? "navy" : "paper"}>
            {g.n} – {g.label}
          </SectionLabel>
          <h2 className={navy ? H2_ON_NAVY : H2_CLASS}>{g.title}</h2>
          <div className="flex flex-col gap-5 pt-2">
            {g.who ? (
              <AskBox who={g.who} ask={g.ask} navy={navy} />
            ) : (
              <p
                className={`border-l-2 pl-5 font-serif text-[24px] font-light leading-[1.3] md:text-[clamp(26px,2.4vw,32px)] ${navy ? "border-gold-on-navy text-on-navy" : "border-gold text-ink"}`}
              >
                {g.ask}
              </p>
            )}
            <p className={navy ? BODY_ON_NAVY : BODY}>{g.rest}</p>
            {g.caseLink && (
              <p className="flex flex-col gap-1 pt-1">
                <span className={navy ? LABEL_ON_NAVY : LABEL}>z praxe</span>
                <Link href={g.caseLink.href} className={`self-start text-base ${link}`}>
                  {g.caseLink.label}
                </Link>
              </p>
            )}
          </div>
        </div>
        <FactsCard
          navy={navy}
          price={g.price}
          priceNote={g.priceNote}
          rows={[
            [
              "co zjistíte",
              <ul key="f" className="flex flex-col gap-1.5">
                {g.find.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span aria-hidden="true" className={navy ? "text-gold-on-navy" : "text-gold"}>
                      –
                    </span>
                    {f}
                  </li>
                ))}
              </ul>,
            ],
            [
              "kde začít",
              <>
                {g.start.map((s, i) => (
                  <span key={s.href}>
                    {i > 0 && <span className={navy ? "text-on-navy-muted" : "text-muted"}>, dlouhodobě </span>}
                    <Link href={s.href} className={link}>
                      {s.label}
                    </Link>
                  </span>
                ))}
              </>,
            ],
          ]}
        />
      </div>
    </section>
  );
}

export default function ProKoho() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Pro koho" }]}
        eyebrow="Pro koho / 01–03"
        title="Pro firmy, které mají dobrou pověst ve skutečnosti, ale AI o ní neví."
        aside={
          <Image
            src="/images/web-stranka-pro-koho.webp"
            alt="Ruce na klávesnici notebooku, na obrazovce stránka Pro koho"
            width={800}
            height={600}
            sizes="(max-width: 1024px) 100vw, 560px"
            priority
            className="h-auto w-full"
          />
        }
      >
        <p className={LEAD}>
          Jsem Eva Sezemská, AI Search Strategist z Mladé Boleslavi. Pracuji
          s ubytováním, řemesly a místními službami z Mladé Boleslavi, Českého
          ráje i odjinud, které chtějí být mezi doporučenými, když se zákazník
          zeptá vyhledávače nebo AI, koho si má vybrat.
        </p>
        <GroupIndex />
      </ServiceHero>

      {groups.map((g) => (
        <Group key={g.id} g={g} />
      ))}

      <Band split={false} label="04 – pro koho nejsem" title="Pro koho nejsem">
        <CatalogList items={notFor} />
      </Band>

      <FinalCta number="05" title="Nejste si jistí, kam patříte?">
        60 minut na to, abychom zjistili, kde začít.
      </FinalCta>
    </div>
  );
}
