"use client";

import { useRef, useState } from "react";
import { LABEL, TEXT_LINK } from "./Ui";

// Tip a postupné odhalení odpovědi. Seznam je v <details>, takže je ve zdrojovém kódu
// stránky a bez JavaScriptu se dá otevřít obyčejným kliknutím na „Zobrazit…“.
const GUESSES = [
  { label: "méně než 5", hit: (n: number) => n < 5 },
  { label: "5–8", hit: (n: number) => n >= 5 && n <= 8 },
  { label: "víc než 8", hit: (n: number) => n > 8 },
];

const TIP_BTN =
  "inline-flex min-h-12 items-center justify-center border border-ink bg-transparent px-5 text-base font-semibold text-ink transition-[background-color,color,transform] duration-150 ease-[var(--ease-out)] hover:bg-ink hover:text-paper active:scale-[0.97] motion-reduce:active:scale-100";

export default function RecommendationReveal({ names, tool }: { names: string[]; tool: string }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [guess, setGuess] = useState<number | null>(null);
  const count = names.length;

  const pick = (i: number) => {
    setGuess(i);
    if (detailsRef.current) detailsRef.current.open = true;
    // Tlačítko po kliknutí zmizí, focus proto přejde na odpověď
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  return (
    <div className="flex flex-col gap-6">
      <p className="font-serif text-[26px] leading-[1.3] text-ink sm:text-[28px]">
        Koho by {tool} doporučil vašemu zákazníkovi?
      </p>

      {!open && (
        <div className="flex flex-col gap-4">
          <p className="text-base leading-[1.6] text-ink-2">
            Zkuste si nejdřív tipnout, kolik podniků AI jmenuje. Pak se podívejte na skutečnou odpověď.
          </p>
          <div role="group" aria-label="Váš tip" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {GUESSES.map((g, i) => (
              <button key={g.label} type="button" className={TIP_BTN} onClick={() => pick(i)}>
                {g.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <details ref={detailsRef} className="group" onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary className={`inline-flex min-h-11 items-center text-base group-open:hidden ${TEXT_LINK}`}>
          Zobrazit, koho AI doporučila
        </summary>

        {/* Řádky se při otevření vypíšou postupně, jako když AI odpovídá */}
        <div ref={resultRef} tabIndex={-1} className="outline-none">
          <ol>
            {names.map((name, i) => (
              <li
                key={name}
                style={{ "--i": i } as React.CSSProperties}
                className="typed-row flex items-baseline justify-between gap-6 border-t border-rule py-4"
              >
                <span className="text-[18px] font-medium text-ink">{name}</span>
                <span className={LABEL}>{String(i + 1).padStart(2, "0")}</span>
              </li>
            ))}
            {/* Prázdné místo na seznamu: tady chybí firma návštěvníka */}
            <li
              style={{ "--i": count + 1 } as React.CSSProperties}
              className="typed-row flex items-baseline justify-between gap-6 border-y border-dashed border-muted py-4"
            >
              <span className="font-mono text-[15px] tracking-[0.04em] text-muted">vaše firma?</span>
              <span className={LABEL}>{String(count + 1).padStart(2, "0")}</span>
            </li>
          </ol>

          {guess !== null && (
            <p
              style={{ "--i": count + 2 } as React.CSSProperties}
              className="typed-row mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border border-rule px-4 py-3"
              aria-live="polite"
            >
              <span className={LABEL}>váš tip: {GUESSES[guess].label}</span>
              <span className="text-[16px] font-semibold text-ink">
                {GUESSES[guess].hit(count) ? "Trefa. " : ""}AI jmenovala {count} podniků.
              </span>
            </p>
          )}

          <p
            style={{ "--i": count + 3 } as React.CSSProperties}
            className="typed-row mt-5 text-[15px] leading-[1.6] text-ink-2"
          >
            Ke každému podniku AI automaticky vygenerovala vlastní popis atmosféry a doporučení —
            zdarma, bez jakékoli reklamy. Podnik, který na tomhle seznamu není, o&nbsp;tenhle moment
            přichází úplně.
          </p>
        </div>
      </details>
    </div>
  );
}
