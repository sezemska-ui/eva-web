import { Breadcrumbs } from "./Seo";
import {
  BODY,
  BODY_ON_NAVY,
  CatalogFacts,
  H2_CLASS,
  H2_ON_NAVY,
  LABEL,
  SECTION_Y,
  SectionLabel,
  TWO_COLS,
  WRAP,
} from "./Ui";

// Stavební prvky podstránek služeb v designu Katalogový zápis (stejné jako úvodní stránka)

type Crumb = { label: string; href?: string };

// Úvod podstránky: vlevo štítek, H1 a úvodní text, vpravo katalogový štítek s fakty o službě
export function ServiceHero({
  crumbs,
  eyebrow,
  title,
  facts,
  aside,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  facts?: [string, React.ReactNode][];
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const side = aside ?? (facts ? <CatalogFacts rows={facts} /> : null);
  return (
    <section className={`${WRAP} pb-[clamp(80px,9vw,128px)] pt-[clamp(40px,5vw,72px)]`}>
      <Breadcrumbs items={crumbs} />
      <div
        className={`grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,88px)] gap-y-12 ${side ? "lg:grid-cols-2" : ""}`}
      >
        <div className="flex max-w-[760px] flex-col gap-[26px]">
          <p className={LABEL}>{eyebrow}</p>
          <h1 className="font-serif text-[36px] font-light leading-[1.08] tracking-[-0.01em] text-ink md:text-[clamp(40px,5vw,64px)]">
            {title}
          </h1>
          {children}
        </div>
        {side && <div className="lg:pt-10">{side}</div>}
      </div>
    </section>
  );
}

// Sekce na plnou šířku. split: štítek a nadpis vlevo, obsah vpravo; jinak obsah pod nadpisem.
export function Band({
  tone = "paper",
  label,
  title,
  intro,
  split = true,
  children,
}: {
  tone?: "paper" | "paper-2" | "navy";
  label: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  split?: boolean;
  children?: React.ReactNode;
}) {
  const navy = tone === "navy";
  const bg = navy ? "bg-navy text-on-navy" : tone === "paper-2" ? "bg-paper-2" : "";
  return (
    <section className={bg}>
      <div className={`${WRAP} ${SECTION_Y} ${split ? `${TWO_COLS} items-start` : "flex flex-col gap-12"}`}>
        <div className="flex max-w-[760px] flex-col gap-6">
          <SectionLabel tone={navy ? "navy" : "paper"}>{label}</SectionLabel>
          {title && <h2 className={navy ? H2_ON_NAVY : H2_CLASS}>{title}</h2>}
          {intro}
        </div>
        {children && <div className={`flex min-w-0 flex-col gap-5 ${split ? "md:pt-11" : ""}`}>{children}</div>}
      </div>
    </section>
  );
}

// Odstavec v sekci; tone navy pro tmavé pozadí
export function Text({ children, tone = "paper" }: { children: React.ReactNode; tone?: "paper" | "navy" }) {
  return <p className={tone === "navy" ? BODY_ON_NAVY : BODY}>{children}</p>;
}

// Seznam s linkami jako seznam služeb: mono číslo, nadpis v Newsreaderu, popis
export function CatalogList({ items }: { items: { n?: string; title: string; text: string }[] }) {
  const numbered = items.some((i) => i.n);
  const Tag = numbered ? "ol" : "ul";
  return (
    <Tag className="border-b border-rule">
      {items.map(({ n, title, text }) => (
        <li
          key={title}
          className={`grid grid-cols-1 items-baseline gap-x-8 gap-y-2 border-t border-rule py-7 lg:gap-x-12 ${
            numbered
              ? "md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1.4fr)]"
              : "md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
          }`}
        >
          {n && <span className={LABEL}>{n}</span>}
          <h3 className="font-serif text-[22px] font-normal leading-[1.25] text-ink md:text-[26px]">{title}</h3>
          <p className="max-w-[48ch] text-[17px] leading-[1.65] text-ink-2">{text}</p>
        </li>
      ))}
    </Tag>
  );
}
