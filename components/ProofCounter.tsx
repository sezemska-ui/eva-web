"use client";

import { useEffect, useRef, useState } from "react";

// Důkaz v číslech na navy: 30 testů jako mřížka, po zobrazení se doplní z 6 na 23 a číslo napočítá.
// Bez JavaScriptu a při omezení animací se rovnou ukáže konečný stav.

const TOTAL = 30;
const FROM = 6;
const TO = 23;
const DURATION = 1400;

export default function ProofCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(TO);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Začít od výchozího stavu jen tehdy, když sekce ještě není vidět
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    setN(FROM);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + 300;
        const tick = (t: number) => {
          const p = Math.min(1, Math.max(0, (t - start) / DURATION));
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(FROM + (TO - FROM) * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Doporučení ve 30 testech: na začátku ${FROM} z ${TOTAL}, po 31 dnech ${TO} z ${TOTAL}`}
      className="flex flex-col gap-8 border border-rule-navy bg-navy-2 p-6 md:p-10"
    >
      <div aria-hidden="true" className="flex items-end justify-between gap-6">
        <span className="flex flex-col gap-2">
          <span className="font-mono text-[13px] tracking-[0.04em] text-on-navy-muted">na začátku</span>
          <span className="font-serif text-[40px] font-light leading-none text-on-navy-muted md:text-[48px]">
            {FROM}
            <span className="text-[18px] md:text-[20px]"> z {TOTAL}</span>
          </span>
        </span>
        <span className="flex flex-col items-end gap-2">
          <span className="font-mono text-[13px] tracking-[0.04em] text-on-navy-muted">po 31 dnech</span>
          <span className="font-serif text-[72px] font-light leading-none tabular-nums text-on-navy md:text-[104px]">
            {n}
            <span className="text-[24px] md:text-[30px]"> z {TOTAL}</span>
          </span>
        </span>
      </div>
      <div aria-hidden="true" className="grid grid-cols-10 gap-1.5 md:gap-2">
        {Array.from({ length: TOTAL }, (_, i) => (
          <span
            key={i}
            className={`aspect-square transition-colors duration-300 motion-reduce:transition-none ${
              i < FROM ? "bg-on-navy-muted/50" : i < n ? "bg-on-navy" : "border border-rule-navy"
            }`}
          />
        ))}
      </div>
      <p aria-hidden="true" className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] tracking-[0.04em] text-on-navy-muted">
        <span className="flex items-center gap-2">
          <span className="size-2.5 bg-on-navy-muted/50" /> doporučena na začátku
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2.5 bg-on-navy" /> přibylo po změnách
        </span>
      </p>
    </div>
  );
}
