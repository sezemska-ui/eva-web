"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { steps, type Step } from "./ServicePath";

// Cesta spolupráce na navy: pět kroků vedle sebe, pod nimi mapa linky (zastávky, časy, odbočky k výstupu)
// a detail vybraného kroku. Na mobilu svislá linka, kroky pod sebou, každý se rozbalí. Ceny a texty kroků bere ze ServicePath (shodují se s JSON-LD).

type Track = {
  kind: "measure" | "milestone";
  mark: string;
  when: string;
  exit?: string;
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

// Zastávka linky: kroužek, u měření zlatý střed, vybraná zastávka zlatý obrys
function Station({ kind, on = false }: { kind: Track["kind"]; on?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex size-4 flex-none items-center justify-center rounded-full border-[3px] bg-navy transition-colors duration-200 motion-reduce:transition-none ${
        on ? "border-gold-on-navy" : "border-on-navy"
      }`}
    >
      {kind === "measure" && <span className="size-1.5 rounded-full bg-gold-on-navy" />}
    </span>
  );
}

// Štítek u kroků, kde se měří stejnými dotazy
function MeasureTag() {
  return (
    <span className="inline-flex border border-gold-on-navy/60 px-1.5 py-px font-mono text-[10px] uppercase leading-[1.5] tracking-[0.08em] text-gold-on-navy">
      měření
    </span>
  );
}

// Fakta kroku: cena, co se měří, pak se rozhodnete
function Facts({ i }: { i: number }) {
  const s = ALL[i];
  const t = TRACK[i];
  const rows: [string, React.ReactNode][] = [
    [
      "cena",
      <>
        {s.price}
        <span className="block text-on-navy-muted">{s.side}</span>
      </>,
    ],
    [
      "co se měří",
      <span key="m" className="flex flex-col items-start gap-1.5">
        {t.kind === "measure" && <MeasureTag />}
        <span>{t.measure}</span>
      </span>,
    ],
    ["orientační čas", t.when],
    ["pak se rozhodnete", t.decide],
  ];
  return (
    <dl className="grid grid-cols-1 border-t border-rule-navy md:grid-cols-[minmax(110px,150px)_1fr] md:gap-x-5">
      {rows.map(([k, v]) => (
        <div key={k} className="flex flex-col gap-0.5 border-b border-rule-navy py-3 md:contents">
          <dt className={`${MONO} text-on-navy-muted md:border-b md:border-rule-navy md:py-3.5`}>{k}</dt>
          <dd className="text-[15px] leading-[1.55] text-on-navy md:border-b md:border-rule-navy md:py-3.5 md:text-base">
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function DetailLink({ i }: { i: number }) {
  const s = ALL[i];
  return (
    <Link
      href={s.href}
      className={`inline-flex min-h-11 items-center border border-on-navy-muted px-5 text-[15px] text-on-navy transition-colors duration-150 ease-[var(--ease-out)] hover:border-on-navy hover:bg-on-navy hover:text-navy ${FOCUS}`}
    >
      Detail: {s.title}
    </Link>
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

  const s = ALL[active];

  return (
    <div>
      {/* Desktop: kroky jako záložky */}
      <div className="hidden lg:block">
        <p className={`${MONO} mb-5 text-right text-on-navy-muted`}>vyberte krok pro detail</p>
        <div role="tablist" aria-label="Kroky spolupráce" className="grid grid-cols-5 border-t border-rule-navy">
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
                className={`relative flex flex-col gap-3 border-r border-rule-navy p-5 text-left transition-colors duration-200 ease-[var(--ease-out)] first:border-l motion-reduce:transition-none ${FOCUS} ${
                  on ? "bg-navy-2" : "hover:bg-navy-2/60"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -top-px h-0.5 transition-colors duration-200 motion-reduce:transition-none ${
                    on ? "bg-gold-on-navy" : "bg-transparent"
                  }`}
                />
                <span className={`${MONO} text-on-navy-muted`}>{step.tag ?? step.label}</span>
                <span className="font-serif text-[21px] leading-[1.2] text-on-navy xl:text-[23px]">{step.title}</span>
                <span className="text-[14px] leading-[1.5] text-on-navy-2">{step.short}</span>
                <span className="mt-auto flex flex-col gap-0.5 pt-3">
                  <span className="font-mono text-[14px] text-on-navy">{step.price}</span>
                  <span className={`${MONO} text-on-navy-muted`}>{step.side}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Mapa linky: zastávky v ose kroků, pod nimi čas a odbočka k výstupu, kde můžete skončit */}
        <div className="relative mt-8 grid grid-cols-5" aria-hidden="true">
          <span className="absolute left-5 right-0 top-[6.5px] h-[3px] bg-on-navy" />
          <span className="absolute right-0 top-[3px] font-mono text-[12px] leading-none text-on-navy">→</span>
          {TRACK.map((t, i) => (
            <div
              key={t.mark}
              onClick={() => setActive(i)}
              className="relative flex cursor-pointer flex-col pl-5 pr-4"
            >
              <Station kind={t.kind} on={i === active} />
              <div
                className={`ml-[7px] mt-1 flex flex-1 flex-col gap-2 border-l border-dashed pb-1 pl-4 pt-3 ${
                  t.exit ? "border-on-navy-muted" : "border-transparent"
                }`}
              >
                <span className={`${MONO} ${i === active ? "text-on-navy" : "text-on-navy-muted"}`}>{t.mark}</span>
                <span className="text-[13px] leading-[1.45] text-on-navy-2">{t.when}</span>
                {t.kind === "measure" && (
                  <span>
                    <MeasureTag />
                  </span>
                )}
                {t.exit && (
                  <span className="mt-auto flex items-baseline gap-2 pt-3 text-[13px] leading-[1.4] text-on-navy">
                    <span className="-ml-4 h-px w-3 flex-none translate-y-[-4px] border-t border-dashed border-on-navy-muted" />
                    <span>
                      <span className={`${MONO} block text-on-navy-muted`}>výstup</span>
                      {t.exit}
                    </span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div
          role="tabpanel"
          id="krok-detail"
          aria-labelledby={`krok-${active}`}
          className="mt-10 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-[clamp(48px,6vw,96px)] border border-rule-navy bg-navy-2 p-10"
        >
          <div className="flex flex-col gap-5">
            <span className={`${MONO} text-on-navy-muted`}>{s.label}</span>
            <h3 className="font-serif text-[32px] font-light leading-[1.15] text-on-navy">{s.title}</h3>
            <p className="max-w-[34em] text-[17px] leading-[1.7] text-on-navy-2">
              {s.text}
              {s.note ? ` ${s.note}` : ""}
            </p>
            <div className="pt-2">
              <DetailLink i={active} />
            </div>
          </div>
          <Facts i={active} />
        </div>
      </div>

      {/* Mobil a tablet: kroky pod sebou, každý se rozbalí */}
      <ol className="relative lg:hidden">
        <span aria-hidden="true" className="absolute bottom-6 left-[6.5px] top-7 w-[3px] bg-on-navy" />
        {ALL.map((step, i) => (
          <li key={step.href} className="relative">
            <details className="price-q group" open={i === 0}>
              <summary className={`flex min-h-11 cursor-pointer items-start gap-4 py-5 ${FOCUS}`}>
                <span className="pt-[3px]">
                  <Station kind={TRACK[i].kind} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className={`${MONO} text-on-navy-muted`}>
                    {step.tag ?? step.label} · {TRACK[i].mark}
                  </span>
                  <span className="font-serif text-[22px] leading-[1.25] text-on-navy">{step.title}</span>
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[14px] text-on-navy-2">
                    {step.price}
                    {TRACK[i].kind === "measure" && <MeasureTag />}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-[20px] text-on-navy-muted transition-transform duration-300 ease-[var(--ease-out)] group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <div className="flex flex-col gap-5 pb-7 pl-8">
                <p className="text-[16px] leading-[1.65] text-on-navy-2">
                  {step.text}
                  {step.note ? ` ${step.note}` : ""}
                </p>
                <Facts i={i} />
                {TRACK[i].exit && (
                  <p className="text-[15px] text-on-navy">
                    <span className={`${MONO} mr-2 text-on-navy-muted`}>výstup</span>
                    {TRACK[i].exit}
                  </p>
                )}
                <div>
                  <DetailLink i={i} />
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
