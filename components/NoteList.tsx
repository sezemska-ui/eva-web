import Link from "next/link";
import { NOTE_KIND, type FieldNote } from "@/lib/fieldNotes";
import { NoteDates } from "./ArticleParts";

// Seznam článků z praxe: řádky s linkami, název a shrnutí vlevo, typ, díl a datum mono písmem.
// tone="navy" pro tmavou sekci na úvodní stránce (text #EFE9DD, shrnutí #BDB6A8, štítky #9C9586, linky #22385A).
export default function NoteList({
  notes,
  showPart,
  tone = "paper",
}: {
  notes: FieldNote[];
  showPart?: boolean;
  tone?: "paper" | "navy";
}) {
  const navy = tone === "navy";
  const rule = navy ? "border-rule-navy" : "border-rule";
  return (
    <ul className={`border-b ${rule}`}>
      {notes.map((note) => (
        <li key={note.href} className={`border-t ${rule}`}>
          <Link
            href={note.href}
            className={`group flex flex-wrap items-baseline justify-between gap-x-12 gap-y-3 py-7 ${navy ? "text-on-navy" : "text-ink"}`}
          >
            <span className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
              <span className={`font-serif text-[22px] leading-[1.3] underline-offset-[5px] group-hover:underline md:text-[26px] ${navy ? "decoration-on-navy-muted" : "decoration-rule"}`}>
                {note.title}
              </span>
              <span className={`max-w-[60ch] text-[16px] leading-[1.6] ${navy ? "text-on-navy-2" : "text-ink-2"}`}>{note.summary}</span>
            </span>
            <span className={`flex flex-col gap-1 font-mono text-[13px] tracking-[0.04em] ${navy ? "text-on-navy-muted" : "text-muted"}`}>
              <span>
                {NOTE_KIND[note.group]}
                {showPart && note.part ? ` · ${note.part}` : ""}
              </span>
              <span>
                <NoteDates note={note} />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
