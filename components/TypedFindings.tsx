"use client";

import { useEffect, useRef, useState } from "react";

// Výsledek na kartě zápisu se dopíše jako odpověď AI: odrážky jedna po druhé, se zlatou čárkou jako v logu.
// Celý text je v HTML od začátku (čtečky a roboti ho čtou ve skryté kopii), animace jen odkrývá viditelnou vrstvu.
// Přehraje se jednou, až karta vjede do obrazu; při omezení pohybu se ukáže hned celý.

const DURATION = 2400; // ms na všechny tři odrážky dohromady

export default function TypedFindings({ items }: { items: string[] }) {
  const total = items.reduce((s, t) => s + t.length, 0);
  const [shown, setShown] = useState(total);
  const [typing, setTyping] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let started = false;
    // Schovat až v dalším snímku, karta pod okrajem obrazovky to nepozná
    const hide = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.85) return; // už je vidět, nech celý text
      setShown(0);
      io.observe(el);
    });
    const io = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((e) => e.isIntersecting)) return;
        started = true;
        io.disconnect();
        setTyping(true);
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / DURATION);
          setShown(Math.round(p * total));
          if (p < 1) raf = requestAnimationFrame(tick);
          else setTyping(false);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    return () => {
      cancelAnimationFrame(hide);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [total]);

  // Kolik znaků ukázat v každé odrážce a za kterou patří čárka
  const parts = items.map((t, i) => {
    const before = items.slice(0, i).reduce((s, x) => s + x.length, 0);
    return Math.max(0, Math.min(t.length, shown - before));
  });
  const caretAt = typing ? parts.findIndex((n, i) => n < items[i].length) : items.length - 1;

  return (
    <span ref={ref} className="flex flex-col gap-2.5">
      {items.map((t, i) => (
        <span key={t} className="flex gap-3 text-[16px] leading-[1.55] text-ink-2">
          <span aria-hidden="true" className={parts[i] > 0 ? "text-muted" : "text-transparent"}>
            –
          </span>
          <span>
            <span className="sr-only">{t}</span>
            <span aria-hidden="true">
              {t.slice(0, parts[i])}
              {i === caretAt && (
                <span className="es-cursor" style={typing ? { animation: "none" } : undefined} />
              )}
              <span className="text-transparent">{t.slice(parts[i])}</span>
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}
