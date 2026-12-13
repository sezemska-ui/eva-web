"use client";

import { useEffect, useRef, useState } from "react";

// Důkaz v číslech na navy: 30 testů jako mřížka. Když se sekce objeví, čtverečky naskakují jeden po druhém:
// nejdřív 6 doporučení na začátku, po krátké pauze přibývají další až na 23 a velké číslo počítá s nimi.
// Animace se spustí znovu při každém návratu k sekci. Bez JavaScriptu a při omezení animací je vidět rovnou konečný stav.

const TOTAL = 30;
const FROM = 6;
const TO = 23;
const PHASE1 = 600; // naskočí prvních 6
const PAUSE = 450;
const PHASE2 = 1900; // přibude 17 dalších

const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

function countAt(t: number) {
  if (t <= 0) return 0;
  if (t < PHASE1) return Math.ceil((FROM * t) / PHASE1);
  const t2 = t - PHASE1 - PAUSE;
  if (t2 <= 0) return FROM;
  if (t2 >= PHASE2) return TO;
  return FROM + Math.round((TO - FROM) * easeOut(t2 / PHASE2));
}

export default function ProofCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(TO);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    setShown(0);
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf);
        if (!e.isIntersecting) {
          // Úplně mimo obrazovku: připravit na další přehrání
          setShown(0);
          return;
        }
        const start = performance.now() + 200;
        const tick = (now: number) => {
          const t = now - start;
          setShown(countAt(t));
          if (t < PHASE1 + PAUSE + PHASE2) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const big = Math.max(shown, FROM);
  const growing = shown > FROM && shown < TO;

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
          <span
            className={`font-serif text-[72px] font-light leading-none tabular-nums transition-colors duration-300 md:text-[104px] ${
              growing ? "text-gold-on-navy" : "text-on-navy"
            }`}
          >
            {big}
            <span className="text-[24px] text-on-navy md:text-[30px]"> z {TOTAL}</span>
          </span>
        </span>
      </div>
      <div aria-hidden="true" className="grid grid-cols-10 gap-1.5 md:gap-2">
        {Array.from({ length: TOTAL }, (_, i) => (
          <span key={i} className="relative aspect-square border border-rule-navy">
            {i < shown && (
              <span
                className={`proof-pop absolute -inset-px ${i < FROM ? "bg-on-navy-muted/50" : "bg-on-navy"}`}
              />
            )}
          </span>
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
