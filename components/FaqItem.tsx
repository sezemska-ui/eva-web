import { LABEL } from "@/components/Ui";

// Otázka jako rozbalovací řádek: číslo, otázka, plus, který se otočí na křížek.
// Používá ji /faq i úvodní stránka.
export default function FaqItem({
  n,
  q,
  lead,
  children,
}: {
  n: string;
  q: string;
  lead: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-b border-rule">
      <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[36px_minmax(0,1fr)_24px] items-baseline gap-x-3 py-6 md:grid-cols-[48px_minmax(0,1fr)_24px] [&::-webkit-details-marker]:hidden">
        <span className={LABEL}>{n}</span>
        <span className="font-serif text-[20px] leading-[1.35] text-ink transition-colors duration-200 group-hover:text-ink-2 md:text-[23px]">
          {q}
        </span>
        <span aria-hidden="true" className="relative top-[3px] size-4 self-start justify-self-end transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">
          <span className="absolute left-0 top-1/2 h-px w-4 bg-ink" />
          <span className="absolute left-1/2 top-0 h-4 w-px bg-ink" />
        </span>
      </summary>
      <div className="pb-8 md:pl-[60px] md:pr-9">
        <p className="mb-5 max-w-[34em] font-serif text-[20px] leading-[1.45] text-ink md:text-[22px]">{lead}</p>
        {children}
      </div>
    </details>
  );
}
