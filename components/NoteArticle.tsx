import Link from "next/link";
import { NOTE_KIND, caseStudy, formatNoteDate, getNote, noteCode, noteNumber } from "@/lib/fieldNotes";
import { WRAP } from "./Ui";
import NoteToc from "./NoteToc";

// Šablona zápisu z praxe jako protokol z měření: vlevo hlavička (číslo, údaje, výsledek, osnova),
// uprostřed svislé měřítko, vpravo text článku. Podnadpisy dostávají čísla na okraji (globals.css, .note-body).

export function NoteFindings({ href, className = "" }: { href: string; className?: string }) {
  const note = getNote(href);
  return (
    <div className={`flex flex-col gap-3 border border-rule bg-paper-2 p-5 ${className}`}>
      <p className="flex items-center gap-3 font-mono text-[13px] tracking-[0.04em] text-muted">
        <span aria-hidden="true" className="h-px w-6 bg-ink" />
        výsledek
      </p>
      <ol className="flex flex-col gap-3">
        {note.findings.map((f, i) => (
          <li key={f} className="flex gap-3 text-[15px] leading-[1.55] text-ink">
            <span className="flex-none pt-[2px] font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span>
              {f}
              {/* Stejná zlatá čárka jako v logu, v článku bez dopisování */}
              {i === note.findings.length - 1 && <span aria-hidden="true" className="es-cursor" />}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SeriesNav({ href }: { href: string }) {
  const i = caseStudy.findIndex((n) => n.href === href);
  if (i < 0) return null;
  const prev = caseStudy[i - 1];
  const next = caseStudy[i + 1];
  const cell = "group flex flex-col gap-2 border-t border-rule py-6";
  return (
    <nav aria-label="Díly případové studie" className="mt-16 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className={cell}>
          <span className="font-mono text-[13px] tracking-[0.04em] text-muted">předchozí · {prev.part?.toLowerCase()}</span>
          <span className="font-serif text-[20px] leading-[1.3] text-ink decoration-rule underline-offset-[5px] group-hover:underline">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next && (
        <Link href={next.href} className={`${cell} sm:text-right`}>
          <span className="font-mono text-[13px] tracking-[0.04em] text-muted">další · {next.part?.toLowerCase()}</span>
          <span className="font-serif text-[20px] leading-[1.3] text-ink decoration-rule underline-offset-[5px] group-hover:underline">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}

export default function NoteArticle({ href, children }: { href: string; children: React.ReactNode }) {
  const note = getNote(href);
  const facts: [string, React.ReactNode][] = [
    ["typ", `${NOTE_KIND[note.group]}${note.part ? ` · ${note.part.toLowerCase()}` : ""}`],
    ...(note.field ? ([["obor a místo", note.field]] as [string, string][]) : []),
    ...(note.method ? ([["metoda", note.method]] as [string, string][]) : []),
    [
      "autorka",
      <Link key="a" href="/o-mne" className="underline decoration-rule underline-offset-[4px] hover:decoration-ink">
        Eva Sezemská
      </Link>,
    ],
    ["vydáno", formatNoteDate(note.datePublished)],
    ...(note.dateModified !== note.datePublished
      ? ([["aktualizováno", formatNoteDate(note.dateModified)]] as [string, string][])
      : []),
  ];
  return (
    <div data-full-bleed>
      <div
        className={`${WRAP} grid grid-cols-1 gap-x-[clamp(40px,5vw,72px)] pb-[clamp(80px,9vw,128px)] pt-[clamp(40px,5vw,72px)] lg:grid-cols-[280px_minmax(0,1fr)]`}
      >
        {/* Hlavička protokolu, na mobilu jen číslo a údaje nahoře */}
        <aside className="relative mb-10 lg:mb-0">
          {/* Svislé měřítko uprostřed mezery mezi hlavičkou a textem */}
          <span aria-hidden="true" className="ruler-spine hidden lg:block" />
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pb-8 lg:[scrollbar-color:var(--color-rule)_transparent] lg:[scrollbar-width:thin]">
            <div className="flex items-end gap-4">
              <span className="font-serif text-[56px] leading-[0.9] text-ink">{noteNumber(href)}</span>
              <span className="pb-1 font-mono text-[13px] tracking-[0.04em] text-muted">protokol {noteCode(href)}</span>
            </div>
            <dl className="border-t border-rule">
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5 border-b border-rule py-2.5">
                  <dt className="font-mono text-[12px] tracking-[0.04em] text-muted">{k}</dt>
                  <dd className="text-[15px] leading-[1.45] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <NoteFindings href={href} className="hidden lg:flex" />
            <NoteToc />
          </div>
        </aside>

        <article className="note-body min-w-0 max-w-[760px]">
          {children}
          <SeriesNav href={href} />
        </article>
      </div>
    </div>
  );
}
