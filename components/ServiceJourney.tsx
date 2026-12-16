"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { steps, type Step } from "./ServicePath";

// Cesta spolupráce na navy: jedna řada, linka se zastávkami a pod každou číslo, název, čas a cena.
// Pod řadou detail vybraného kroku. Na mobilu svislá linka, detail se rozbalí pod vybraným krokem. Ceny a texty kroků bere ze ServicePath (shodují se s JSON-LD).

type Track = {
  kind: "measure" | "milestone";
  mark: string;
  when: string;
  exit?: string;
  video?: boolean;
  measure: string;
  decide: string;
};

const TRACK: Track[] = [
  {
    kind: "milestone",
    mark: "první zjištění",
    when: "týden 1",
    measure: "První zjištění: jak vás AI vidí dnes.",
    decide: "Jestli má smysl audit.",
  },
  {
    kind: "measure",
    mark: "výchozí měření",
    when: "týdny 1–3",
    exit: "plán realizujete sami",
    video: true,
    measure:
      "Výchozí měření: dotazy vašich zákazníků ve třech nástrojích, odpovědi archivované jako doklad.",
    decide: "Plán realizujete sami nebo s webmasterem, nebo pokračujete strategií.",
  },
  {
    kind: "milestone",
    mark: "cíle",
    when: "týdny 4–5",
    exit: "podklady předáte webmasterovi",
    measure: "Cíle: u kterých dotazů chcete být doporučeni.",
    decide: "Podklady předáte webmasterovi, nebo pokračujete implementací.",
  },
  {
    kind: "measure",
    mark: "kontrolní měření",
    when: "týdny 5–8 podle webmastera, kontrolní měření cca 4 týdny po nasazení",
    exit: "hotovo, ověřeno měřením",
    measure: "Kontrolní měření: stejné dotazy po nasazení změn.",
    decide: "Skončit, nebo pokračovat budováním důvěryhodnosti.",
  },
  {
    kind: "measure",
    mark: "měsíční přehled",
    when: "min. 3 měsíce, průběžně",
    measure: "Měsíční přehled: stejné dotazy každý měsíc.",
    decide: "Po 3 měsících, jestli pokračovat.",
  },
];

const ALL = steps as Step[];

const MONO = "font-mono text-[12px] tracking-[0.04em]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-on-navy";

// Zastávka linky: kroužek, u měření plný světlý střed, vybraná zastávka zlatý obrys
function Station({ kind, on }: { kind: Track["kind"]; on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative z-10 flex size-[18px] flex-none items-center justify-center rounded-full border-[3px] bg-navy transition-colors duration-200 motion-reduce:transition-none ${
        on ? "border-gold-on-navy" : "border-on-navy"
      }`}
    >
      {kind === "measure" && <span className="size-1.5 rounded-full bg-on-navy" />}
    </span>
  );
}

// Štítek u kroků, kde se měří stejnými dotazy
function MeasureTag() {
  return (
    <span className="inline-flex border border-rule-navy px-1.5 font-mono text-[11px] leading-[1.6] tracking-[0.04em] text-on-navy-muted">
      měření
    </span>
  );
}

// Ukázka výstupu auditu: stejné video jako na /sluzby/ai-search-visibility-audit.
// Náhled i video se začnou načítat, až když je přehrávač vidět; bez automatického přehrávání.
// Na desktopu jde tlačítkem zvětšit přes celou šířku detailu (jako kino režim na YouTube); prvek videa zůstává stejný, takže přehrávání nepřeruší.
const VIDEO = {
  src: "/videos/ukazka-auditu-ai-viditelnosti.mp4",
  poster: "/images/ukazka-auditu-ai-viditelnosti.webp",
};

function AuditVideo({ wide, onToggle }: { wide: boolean; onToggle: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span className="flex flex-col gap-2">
      <span className="flex items-center justify-between gap-4">
        <span className={`${MONO} text-on-navy-muted`}>ukázka výstupu</span>
        <button
          type="button"
          aria-pressed={wide}
          onClick={onToggle}
          className={`hidden min-h-11 items-center px-1 font-mono text-[12px] tracking-[0.04em] text-on-navy underline decoration-on-navy-muted underline-offset-4 transition-colors duration-150 hover:decoration-on-navy lg:inline-flex ${FOCUS}`}
        >
          {wide ? "menší video" : "větší video"}
        </button>
      </span>
      <video
        ref={ref}
        controls
        muted
        playsInline
        preload="none"
        poster={visible ? VIDEO.poster : undefined}
        aria-label="Video: ukázka webové aplikace s výsledky auditu AI viditelnosti"
        className="aspect-video w-full border border-rule-navy bg-navy"
      >
        {visible && <source src={VIDEO.src} type="video/mp4" />}
      </video>
      <span className={`${MONO} text-on-navy-muted`}>ukázka na vymyšlené firmě</span>
    </span>
  );
}

// Údaje pod zastávkou: číslo, název, čas, cena, štítek měření
function StopInfo({ i, on }: { i: number; on: boolean }) {
  const step = ALL[i];
  const t = TRACK[i];
  return (
    <span className="flex min-w-0 flex-col gap-1.5">
      <span className={`${MONO} ${on ? "text-on-navy" : "text-on-navy-muted"}`}>{step.tag ?? step.label}</span>
      <span className="font-serif text-[21px] leading-[1.2] text-on-navy xl:text-[23px]">{step.title}</span>
      <span className="text-[13px] leading-[1.45] text-on-navy-2">{t.when}</span>
      <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <span className="font-mono text-[14px] text-on-navy">{step.price}</span>
        {t.kind === "measure" && <MeasureTag />}
      </span>
    </span>
  );
}

// Detail kroku: text, katalogový štítek (cena, co se měří, orientační čas, pak se rozhodnete, výstup) a odkaz
// heading: název jako h3 jen v mobilním seznamu, na desktopu panel pojmenuje záložka, aby nebyl nadpis na stránce dvakrát
function Detail({ i, heading = false }: { i: number; heading?: boolean }) {
  const [wide, setWide] = useState(false);
  const s = ALL[i];
  const t = TRACK[i];
  const Title = heading ? "h3" : "p";
  const rows: [string, React.ReactNode][] = [
    [
      "cena",
      <>
        {s.price}
        <span className="block text-on-navy-muted">{s.side}</span>
      </>,
    ],
    ["co se měří", t.measure],
    ["orientační čas", t.when],
    ["pak se rozhodnete", t.decide],
    ...(t.exit ? ([["výstup", t.exit]] as [string, React.ReactNode][]) : []),
  ];
  return (
    <div className="journey-fade grid grid-cols-1 gap-x-[clamp(48px,6vw,96px)] gap-y-8 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <Title className="font-serif text-[28px] font-light leading-[1.15] text-on-navy lg:text-[32px]">{s.title}</Title>
        <p className="max-w-[34em] text-[16px] leading-[1.7] text-on-navy-2 lg:text-[17px]">
          {s.text}
          {s.note ? ` ${s.note}` : ""}
        </p>
        <div className="pt-1">
          <Link
            href={s.href}
            className={`inline-flex min-h-11 items-center border border-on-navy-muted px-5 text-[15px] text-on-navy transition-colors duration-150 ease-[var(--ease-out)] hover:border-on-navy hover:bg-on-navy hover:text-navy ${FOCUS}`}
          >
            Detail: {s.title}
          </Link>
        </div>
      </div>
      <dl className="grid grid-cols-1 self-start border-t border-rule-navy md:grid-cols-[minmax(110px,150px)_1fr] md:gap-x-5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-0.5 border-b border-rule-navy py-3 md:contents">
            <dt className={`${MONO} text-on-navy-muted md:border-b md:border-rule-navy md:py-3.5`}>{k}</dt>
            <dd className="text-[15px] leading-[1.55] text-on-navy md:border-b md:border-rule-navy md:py-3.5 md:text-base">
              {v}
            </dd>
          </div>
        ))}
      </dl>
      {t.video && (
        <div className={wide ? "lg:col-span-2" : "lg:col-start-2"}>
          <AuditVideo wide={wide} onToggle={() => setWide((w) => !w)} />
        </div>
      )}
    </div>
  );
}

export default function ServiceJourney() {
  const [active, setActive] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Šipky mezi kroky jako u záložek
  function onKey(e: React.KeyboardEvent, i: number) {
    const last = ALL.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      {/* Desktop: jedna řada, linka se zastávkami, pod ní detail */}
      <div className="hidden lg:block">
        <div role="tablist" aria-label="Kroky spolupráce" className="relative grid grid-cols-5">
          <span aria-hidden="true" className="absolute left-5 right-0 top-[35px] h-[3px] bg-on-navy" />
          <span aria-hidden="true" className="absolute -right-1 top-[29px] font-mono text-[13px] leading-none text-on-navy">
            →
          </span>
          {ALL.map((step, i) => {
            const on = i === active;
            return (
              <button
                key={step.href}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`krok-${i}`}
                aria-selected={on}
                aria-controls="krok-detail"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`group relative flex flex-col gap-5 px-5 pb-6 pt-7 text-left transition-colors duration-200 ease-[var(--ease-out)] motion-reduce:transition-none ${FOCUS} ${
                  on ? "bg-navy-2" : "hover:bg-navy-2/50"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-0.5 transition-colors duration-200 motion-reduce:transition-none ${
                    on ? "bg-gold-on-navy" : "bg-transparent"
                  }`}
                />
                <Station kind={TRACK[i].kind} on={on} />
                <StopInfo i={i} on={on} />
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="krok-detail"
          aria-labelledby={`krok-${active}`}
          className="border border-rule-navy bg-navy-2 p-10"
        >
          <Detail key={active} i={active} />
        </div>
      </div>

      {/* Mobil a tablet: svislá linka, detail pod vybraným krokem */}
      <ol className="relative lg:hidden">
        <span aria-hidden="true" className="absolute bottom-8 left-[7.5px] top-6 w-[3px] bg-on-navy" />
        {ALL.map((step, i) => {
          const on = i === active;
          return (
            <li key={step.href} className="relative">
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`krok-m-${i}`}
                onClick={() => setActive(i)}
                className={`flex w-full items-start gap-4 py-5 text-left ${FOCUS}`}
              >
                <span className="pt-1">
                  <Station kind={TRACK[i].kind} on={on} />
                </span>
                <StopInfo i={i} on={on} />
              </button>
              {/* Všechny detaily jsou v HTML, aby je přečetli i roboti; key při zavření zastaví video */}
              <div id={`krok-m-${i}`} hidden={!on} className="mb-6 ml-8 border border-rule-navy bg-navy-2 p-5">
                <Detail key={on ? "open" : "closed"} i={i} heading />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
