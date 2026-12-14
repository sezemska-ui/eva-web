import Link from "next/link";
import { NOTE_KIND, formatNoteDate, noteNumber, type FieldNote } from "@/lib/fieldNotes";

// Katalogová karta zápisu: číslo na tmavém okraji s kroužkovou vazbou jako v sešitě,
// vpravo typ a datum, název, obor a místo a tři hlavní zjištění.
export default function NoteCard({ note }: { note: FieldNote }) {
  return (
    <Link
      href={note.href}
      className="group grid h-full grid-cols-[56px_minmax(0,1fr)] border border-rule bg-paper transition-colors duration-200 hover:border-ink-2 sm:grid-cols-[72px_minmax(0,1fr)]"
    >
      <span className="ring-binding relative flex flex-col gap-1 bg-navy px-3 py-6 sm:px-4">
        <span className="font-mono text-[12px] tracking-[0.04em] text-on-navy-muted">zápis</span>
        <span className="font-serif text-[30px] leading-none text-on-navy sm:text-[36px]">{noteNumber(note.href)}</span>
      </span>
      <span className="flex flex-col gap-4 p-6 pl-8 sm:p-7 sm:pl-9">
        <span className="font-mono text-[13px] tracking-[0.04em] text-muted">
          {NOTE_KIND[note.group]}
          {note.part ? ` · ${note.part}` : ""} · {formatNoteDate(note.datePublished)}
        </span>
        <span className="font-serif text-[24px] leading-[1.25] text-ink decoration-rule underline-offset-[5px] group-hover:underline md:text-[26px]">
          {note.title}
        </span>
        {note.field && <span className="font-mono text-[13px] tracking-[0.04em] text-ink-2">{note.field}</span>}
        <span className="flex flex-col gap-3 border-t border-rule pt-4">
          <span className="font-mono text-[13px] tracking-[0.04em] text-muted">hlavní zjištění</span>
          <span className="flex flex-col gap-2.5">
            {note.findings.map((f) => (
              <span key={f} className="flex gap-3 text-[16px] leading-[1.55] text-ink-2">
                <span aria-hidden="true" className="text-muted">
                  –
                </span>
                <span>{f}</span>
              </span>
            ))}
          </span>
        </span>
        <span className="mt-auto pt-2 text-[15px] font-semibold text-ink underline decoration-rule underline-offset-[6px] group-hover:decoration-ink">
          Číst celý zápis
        </span>
      </span>
    </Link>
  );
}
