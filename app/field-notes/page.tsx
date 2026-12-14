import Link from "next/link";
import { audits, caseStudy, guides, noteNumber, research } from "@/lib/fieldNotes";
import {
  BODY,
  BODY_ON_NAVY,
  CatalogFacts,
  FinalCta,
  H2_CLASS,
  H2_ON_NAVY,
  LEAD,
  SECTION_Y,
  SectionLabel,
  WRAP,
} from "@/components/Ui";
import { ServiceHero } from "@/components/ServicePage";
import NoteCard from "@/components/NoteCard";
import ProofCounter from "@/components/ProofCounter";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Z praxe — Eva Sezemská",
  description:
    "Průvodce AI vyhledáváním, vlastní výzkumy a případové studie z praxe: jak Google a AI systémy rozhodují o tom, koho zákazník uvidí.",
  path: "/field-notes",
});

// Z praxe jako zápisník důkazů: číslované zápisy, hlavní případ na navy, katalogové karty se zjištěními.
// Rytmus: úvod světlý, 01 navy (hlavní případ), 02 světlá (audity a výzkumy), 03 béžová (průvodci), 04 navy (první krok).

// 1 článek, 2–4 články, 5+ článků
function count(n: number, one: string, few: string, many: string) {
  return `${n} ${n === 1 ? one : n >= 2 && n <= 4 ? few : many}`;
}

export default function FieldNotes() {
  const proofs = [...audits, ...research].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Z praxe" }]}
        eyebrow="Z praxe"
        title="Co se skutečně děje ve vyhledávání."
        aside={
          <CatalogFacts
            rows={[
              ["případová studie", count(caseStudy.length, "díl", "díly", "dílů")],
              ["audity", count(audits.length, "studie", "studie", "studií")],
              ["výzkumy", count(research.length, "výzkum", "výzkumy", "výzkumů")],
              ["průvodci", count(guides.length, "článek", "články", "článků")],
            ]}
          />
        }
      >
        <p className={LEAD}>
          Pozorování, testy a analýzy toho, jak Google, AI systémy a digitální
          ekosystémy rozhodují o tom, koho zákazník uvidí.
        </p>
      </ServiceHero>

      {/* 01 – hlavní případ: díly jako kapitoly, vpravo výsledek */}
      <section className="bg-navy text-on-navy">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
          <SectionLabel tone="navy">01 – případová studie</SectionLabel>
          <div className="grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,96px)] gap-y-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="flex flex-col gap-8">
              <h2 className={H2_ON_NAVY}>Fotografka z Českého ráje: z 6 na 23 doporučení z 30 za 31 dní.</h2>
              <p className={BODY_ON_NAVY}>Díly seřazené v pořadí čtení.</p>
              <ol className="relative flex flex-col">
                <span aria-hidden="true" className="absolute bottom-6 left-[7px] top-6 w-px bg-on-navy-muted" />
                {caseStudy.map((n, i) => (
                  <li key={n.href}>
                    <Link href={n.href} className="group relative flex items-start gap-5 py-4">
                      <span
                        aria-hidden="true"
                        className={`relative z-10 mt-2 size-[15px] flex-none rounded-full border-2 bg-navy ${
                          i === caseStudy.length - 2 ? "border-gold-on-navy" : "border-on-navy"
                        }`}
                      />
                      <span className="flex flex-col gap-1">
                        <span className="font-mono text-[13px] tracking-[0.04em] text-on-navy-muted">
                          zápis {noteNumber(n.href)} · {n.part?.toLowerCase()}
                        </span>
                        <span className="font-serif text-[20px] leading-[1.3] text-on-navy decoration-on-navy-muted underline-offset-[5px] group-hover:underline md:text-[22px]">
                          {n.title}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:pt-4">
              <ProofCounter />
            </div>
          </div>
        </div>
      </section>

      {/* 02 – audity a výzkumy jako katalogové karty */}
      <section className="bg-paper">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
          <div className="flex flex-col gap-6">
            <SectionLabel>02 – audity a výzkumy</SectionLabel>
            <h2 className={H2_CLASS}>Co ukázaly testy u konkrétních firem</h2>
            <p className={BODY}>
              Co ukázal audit AI viditelnosti u konkrétních firem. A vlastní
              testy napříč oborem nebo regionem: koho AI doporučuje a proč.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {proofs.map((n) => (
              <li key={n.href}>
                <NoteCard note={n} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 – průvodci */}
      <section className="bg-paper-2">
        <div className={`${WRAP} ${SECTION_Y} flex flex-col gap-12`}>
          <div className="flex flex-col gap-6">
            <SectionLabel>03 – průvodci</SectionLabel>
            <h2 className={H2_CLASS}>Jak AI vyhledávání funguje</h2>
            <p className={BODY}>Jak AI vyhledávání funguje a co znamená pro firmy.</p>
          </div>
          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {guides.map((n) => (
              <li key={n.href}>
                <NoteCard note={n} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta number="04" title="Chcete vědět, co by takový test ukázal u vás?">
        Na úvodní konzultaci se podíváme, co o vás AI ví a kde začít.
      </FinalCta>
    </div>
  );
}
