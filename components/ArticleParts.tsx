import Link from "next/link";
import Image from "next/image";
import { CONSULTATION_HREF, ConsultationButton, LABEL, TEXT_LINK } from "./Ui";
import { caseStudy, formatNoteDate, noteCode, type FieldNote } from "@/lib/fieldNotes";

// „Publikováno 14. 10. 2026“, případně „· Aktualizováno …“, data bere z lib/fieldNotes.ts
export function NoteDates({ note }: { note: FieldNote }) {
  return (
    <>
      Publikováno {formatNoteDate(note.datePublished)}
      {note.dateModified !== note.datePublished && ` · Aktualizováno ${formatNoteDate(note.dateModified)}`}
    </>
  );
}


// Box v textu zápisu (shrnutí, rychlý přehled): stejná podoba jako blok „výsledek“ v hlavičce protokolu
export function NoteBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="my-6 border border-rule bg-paper-2 p-5 sm:p-6">
      <p className="mb-4 flex items-center gap-3 font-mono text-[13px] tracking-[0.04em] text-muted">
        <span aria-hidden="true" className="h-px w-6 bg-ink" />
        {label}
      </p>
      {children}
    </div>
  );
}

// Box o autorce pod každým článkem, vizitka jako na Kontaktu
export function AuthorBox() {
  const linkClass = `py-2 text-base ${TEXT_LINK}`;
  return (
    <div className="mt-14 flex flex-col gap-5 border-y border-rule py-8 first:mt-0 sm:flex-row sm:items-start sm:gap-7">
      <Image
        src="/images/eva-sezemska-portret.webp"
        alt="Eva Sezemská, AI Search Strategist z Mladé Boleslavi"
        width={660}
        height={825}
        sizes="96px"
        className="size-20 flex-none object-cover object-top md:size-24"
      />
      <div>
        <p className={`mb-2 ${LABEL}`}>autorka</p>
        <p className="mb-3 max-w-[56ch] text-[17px] leading-[1.65] text-ink-2">
          Eva Sezemská, AI Search Strategist z Mladé Boleslavi. Pomáhám firmám,
          aby je vyhledávače a AI správně pochopily a doporučily.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/o-mne" className={linkClass}>
            O mně
          </Link>
          <Link href={CONSULTATION_HREF} className={linkClass}>
            Domluvit konzultaci
          </Link>
        </div>
      </div>
    </div>
  );
}

// Body „co si odnést“ na konci zápisu; heading=false, když nad nimi už podnadpis je
export function WhatThisMeans({ points, heading = true }: { points: React.ReactNode[]; heading?: boolean }) {
  return (
    <div className={heading ? "mt-14" : "mt-8"}>
      {heading && (
        <h2 className="mb-6 font-serif text-[clamp(26px,2.4vw,32px)] leading-[1.2] text-ink">Co to znamená pro váš byznys</h2>
      )}
      <p className="mb-3 flex items-center gap-3 font-mono text-[13px] tracking-[0.04em] text-muted">
        <span aria-hidden="true" className="h-px w-6 bg-ink" />
        co si odnést
      </p>
      <ol className="mb-8 flex flex-col border-t border-rule">
        {points.map((p, i) => (
          <li key={i} className="flex gap-5 border-b border-rule py-4 text-[17px] leading-[1.65] text-ink-2">
            <span className="w-6 flex-none pt-[3px] font-mono text-[13px] text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span>{p}</span>
          </li>
        ))}
      </ol>
      <ConsultationButton />
    </div>
  );
}

// Další zápisy pod článkem: s číslem protokolu, bez dílů, které už nabízí navigace předchozí / další
export function RelatedNotes({
  current,
  notes,
}: {
  current: string;
  notes: { title: string; href: string }[];
}) {
  const i = caseStudy.findIndex((n) => n.href === current);
  const neighbours = i < 0 ? [] : [caseStudy[i - 1]?.href, caseStudy[i + 1]?.href];
  const list = notes.filter((n) => n.href !== current && !neighbours.includes(n.href));
  if (!list.length) return null;
  return (
    <div className="mt-14">
      <div className={`mb-4 ${LABEL}`}>další zápisy z praxe</div>
      <div className="flex flex-col border-t border-rule">
        {list.map((note) => (
          <Link
            key={note.href}
            href={note.href}
            className="group grid grid-cols-[64px_1fr] items-baseline gap-4 border-b border-rule py-4"
          >
            <span className="font-mono text-[13px] tracking-[0.04em] text-muted">{noteCode(note.href)}</span>
            <span className="font-serif text-[21px] leading-[1.35] text-ink decoration-rule underline-offset-[5px] group-hover:underline">
              {note.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
