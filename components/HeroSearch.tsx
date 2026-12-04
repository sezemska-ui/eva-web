"use client";

import { useEffect, useState } from "react";

// Ilustrace hledání v úvodu: dotazy se vypisují dokola, konkurence zůstává beze jmen.
// Políčko s názvem firmy nic neodesílá ani neukládá, text žije jen ve stavu komponenty.
const QUERIES = [
  { kdo: "dotaz hosta", q: "Který hotel má nejlepší zázemí pro děti?" },
  { kdo: "dotaz firmy", q: "Kterého dodavatele mám vybrat?" },
  { kdo: "dotaz hosta", q: "Kam na víkend?" },
  { kdo: "dotaz zákazníka", q: "Kdo mi spolehlivě vyčistí fasádu?" },
];

// Šířky šedých linek u tří anonymních řádků konkurence (podle vzoru)
const ROWS = [
  [0.82, 0.58],
  [0.7, 0.46],
  [0.61, 0.52],
];

const TYPE_MS = 60;
const PAUSE_MS = 500;
const HOLD_MS = 4200;
const MONO = "font-mono text-[12px] tracking-[0.04em] text-muted";
const EASE = "cubic-bezier(0.22,1,0.36,1)";

export default function HeroSearch() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(false);
  const [firma, setFirma] = useState("");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // Bez animací: rovnou první dotaz s výsledky
      setIndex(0);
      setTyped(QUERIES[0].q.length);
      setShown(true);
      return;
    }

    const timers: number[] = [];
    let cancelled = false;
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(() => !cancelled && fn(), ms));
    };

    const run = (i: number) => {
      const q = QUERIES[i].q;
      setIndex(i);
      setTyped(0);
      setShown(false);
      for (let n = 1; n <= q.length; n++) later(() => setTyped(n), n * TYPE_MS);
      const typedAt = q.length * TYPE_MS;
      later(() => setShown(true), typedAt + PAUSE_MS);
      later(() => run((i + 1) % QUERIES.length), typedAt + PAUSE_MS + HOLD_MS);
    };
    run(0);

    return () => {
      cancelled = true;
      timers.forEach(window.clearTimeout);
    };
  }, []);

  const current = QUERIES[index];
  const name = firma.trim() || "Vaše firma";

  return (
    <figure className="m-0 border border-rule bg-white">
      <div className="border-b border-rule px-5 pb-[18px] pt-[22px] sm:px-6">
        <p className="font-serif text-[22px] leading-[1.3] text-ink sm:text-[24px]">
          Doporučí vás AI, když se zákazník zeptá na váš obor?
        </p>
      </div>

      {/* Čtečky dostanou všechny dotazy najednou, vizuální psaní je pro ně skryté */}
      <p className="sr-only">
        Ukázka dotazů zákazníků: {QUERIES.map((d) => d.q).join(" ")}
      </p>

      <div className="px-5 pb-1.5 pt-[22px] sm:px-6" aria-hidden="true">
        <p className={`mb-2 ${MONO}`}>{current.kdo}</p>
        <div className="flex min-h-[60px] items-center gap-3 border border-ink px-[18px] py-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6F685B" strokeWidth="1.5" className="flex-none">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <line x1="15.5" y1="15.5" x2="21" y2="21" />
          </svg>
          <span className="min-h-[1.3em] text-[17px] leading-[1.3] text-ink sm:text-[18px]">
            {current.q.slice(0, typed)}
            <span className="hero-caret ml-[3px] inline-block h-5 w-[2px] translate-y-[3px] bg-gold" />
          </span>
        </div>
      </div>

      <div className="px-5 pb-1.5 pt-[18px] sm:px-6">
        <p className={`mb-1.5 ${MONO}`}>odpověď AI doporučí</p>
        <ol>
          {ROWS.map(([a, b], i) => (
            <li key={i} className="flex min-h-12 items-center gap-4 border-t border-[#E4DCCD]">
              <span className={`w-[22px] ${MONO}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="flex flex-1 flex-col gap-1.5" aria-hidden="true">
                {[a, b].map((w, j) => (
                  <span
                    key={j}
                    className={`block origin-left ${j === 0 ? "h-2.5 bg-rule" : "h-1.5 bg-paper-2"}`}
                    style={{
                      width: `${w * 100}%`,
                      transform: shown ? "scaleX(1)" : "scaleX(0)",
                      opacity: shown ? 1 : 0,
                      transition: shown
                        ? `transform 700ms ${EASE} ${i * 120}ms, opacity 400ms ease-out ${i * 120}ms`
                        : "transform 200ms ease-out, opacity 200ms ease-out",
                    }}
                  />
                ))}
              </span>
              <span className={MONO}>konkurence</span>
            </li>
          ))}
          <li
            className="mt-1.5 flex min-h-14 items-center gap-4 border border-dashed border-ink px-3.5"
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? "translateY(0)" : "translateY(6px)",
              transition: shown
                ? `opacity 500ms ease-out 360ms, transform 500ms ${EASE} 360ms`
                : "opacity 200ms ease-out, transform 200ms ease-out",
            }}
          >
            <span className={`w-[22px] ${MONO}`}>?</span>
            <span className="flex-1 font-serif text-[22px] leading-[1.2] text-ink [overflow-wrap:anywhere]">{name}</span>
            <span className={`text-right ${MONO}`}>bude tady?</span>
          </li>
        </ol>
      </div>

      <div className="px-5 pb-[22px] pt-[18px] sm:px-6">
        <label htmlFor="hero-firma" className={`mb-2 block ${MONO}`}>
          představte si tu svou firmu
        </label>
        <input
          id="hero-firma"
          type="text"
          maxLength={40}
          autoComplete="organization"
          placeholder="Název vaší firmy"
          value={firma}
          onChange={(e) => setFirma(e.target.value)}
          className="box-border min-h-12 w-full rounded-none border border-rule bg-paper px-3.5 text-base text-ink placeholder:text-[#8A8374]"
        />
      </div>

      <figcaption className={`flex flex-wrap justify-between gap-x-4 gap-y-1.5 border-t border-rule bg-paper-2 px-5 py-3.5 sm:px-6 ${MONO}`}>
        <span>ilustrace, ne skutečný test</span>
        <span>skutečnou odpověď zjistí audit</span>
      </figcaption>
    </figure>
  );
}
