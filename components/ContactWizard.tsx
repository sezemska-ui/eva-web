"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CONSULTATION_FORM_URL } from "./SiteJsonLd";

// Kontaktní formulář jako průvodce ve třech krocích: s čím přicházíte, jaká je firma, kam se ozvat.
// U každého kroku je vidět, proč se ptám. Odesílá stejná pole jako ConsultationForm (variant contact),
// volby z kroků 1 a 2 jdou na začátek zprávy.

const NEEDS = [
  "AI mě nedoporučuje a nevím proč",
  "AI o mně píše něco špatně nebo mě plete s někým jiným",
  "Konkurence se v odpovědích AI objevuje, já ne",
  "Chci vědět, jak na tom jsem, než do něčeho investuji",
];
const KINDS = ["Ubytování nebo hotel", "Řemeslo nebo místní služba", "Osobní značka (fotografka, poradce…)"];
const OTHER_NEED = "Něco jiného";
const OTHER_KIND = "Jiný obor";

const inputClass =
  "w-full border border-rule bg-transparent px-4 py-3 text-[15px] text-ink placeholder:text-muted focus:border-ink focus:outline-none user-invalid:border-error user-invalid:bg-error/5";
const labelClass = "mb-1.5 block text-[13px] text-ink-2";
const MONO = "font-mono text-[13px] tracking-[0.04em] text-muted";
const BTN =
  "inline-flex min-h-12 items-center border border-navy bg-navy px-7 py-4 text-base font-semibold leading-none tracking-[0.02em] text-on-navy transition-colors duration-200 hover:bg-navy-2 disabled:cursor-not-allowed disabled:opacity-40";
const BACK =
  "inline-flex min-h-12 items-center px-2 text-[15px] text-ink-2 underline decoration-rule underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-ink";

// Klikací volba: celá karta je popisek přepínače, vybraná má tmavý obrys a plný kroužek
function Choice({
  name,
  value,
  checked,
  onChange,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <label
      className={`flex min-h-14 cursor-pointer items-center gap-4 border px-4 py-3 text-[16px] leading-[1.4] transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
        checked ? "border-ink bg-paper-2 text-ink" : "border-rule text-ink-2 hover:border-ink-2 hover:text-ink"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex size-[18px] flex-none items-center justify-center rounded-full border-2 ${checked ? "border-ink" : "border-rule"}`}
      >
        {checked && <span className="size-2 rounded-full bg-ink" />}
      </span>
      {value}
    </label>
  );
}

export default function ContactWizard() {
  const [step, setStep] = useState(1);
  const [need, setNeed] = useState("");
  const [needOther, setNeedOther] = useState("");
  const [kind, setKind] = useState("");
  const [kindOther, setKindOther] = useState("");
  const [jmeno, setJmeno] = useState("");
  const [email, setEmail] = useState("");
  const [web, setWeb] = useState("");
  const [popis, setPopis] = useState("");
  const [website, setWebsite] = useState(""); // honeypot pro roboty
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Po přechodu na další krok přesunout fokus na jeho nadpis (čtečky obrazovky i klávesnice)
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  function go(n: number) {
    moved.current = true;
    setStep(n);
  }

  const needText = need === OTHER_NEED ? needOther.trim() : need;
  const kindText = kind === OTHER_KIND ? kindOther.trim() : kind;
  const canNext1 = need !== "" && (need !== OTHER_NEED || needOther.trim() !== "");
  const canNext2 = kind !== "" && (kind !== OTHER_KIND || kindOther.trim() !== "");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 3) {
      if ((step === 1 && canNext1) || (step === 2 && canNext2)) go(step + 1);
      return;
    }
    setStatus("sending");
    const zprava = [
      "Zpráva z kontaktního formuláře",
      `S čím přichází: ${needText}`,
      `Firma: ${kindText}`,
      `Web: ${web || "—"}`,
      "",
      popis,
    ].join("\n");
    try {
      await fetch(CONSULTATION_FORM_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          jmeno,
          email,
          zprava,
          souhlas: true, // souhlas je dán odesláním formuláře
          website,
          web,
          obor: kindText,
        }),
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-rule bg-paper p-6 sm:p-8" role="status">
        <p className="font-serif text-xl text-ink">Díky. Ozvu se do 48 hodin v pracovní dny.</p>
      </div>
    );
  }

  const HEAD = "font-serif text-[26px] font-normal leading-[1.2] text-ink outline-none md:text-[30px]";
  const WHY = "text-[14px] leading-[1.55] text-muted";

  return (
    <form onSubmit={submit} className="flex flex-col gap-7 border border-rule bg-paper p-6 sm:p-8">
      {/* Ukazatel kroků */}
      <div className="flex flex-col gap-3">
        <span className={MONO}>krok {step} ze 3</span>
        <div aria-hidden="true" className="grid grid-cols-3 gap-1.5">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`h-0.5 transition-colors duration-300 motion-reduce:transition-none ${n <= step ? "bg-ink" : "bg-rule"}`}
            />
          ))}
        </div>
      </div>

      <div key={step} className="journey-fade flex flex-col gap-6">
        {step === 1 && (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 flex flex-col gap-2">
              <h2 ref={headingRef} tabIndex={-1} className={HEAD}>
                S čím přicházíte?
              </h2>
              <span className={WHY}>Podle toho si před odpovědí projdu, kde hledat.</span>
            </legend>
            {[...NEEDS, OTHER_NEED].map((v) => (
              <Choice key={v} name="need" value={v} checked={need === v} onChange={setNeed} />
            ))}
            {need === OTHER_NEED && (
              <div className="pt-1">
                <label htmlFor="need-other" className={labelClass}>
                  Co řešíte?
                </label>
                <input
                  id="need-other"
                  type="text"
                  value={needOther}
                  onChange={(e) => setNeedOther(e.target.value)}
                  className={inputClass}
                  autoFocus
                />
              </div>
            )}
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 flex flex-col gap-2">
              <h2 ref={headingRef} tabIndex={-1} className={HEAD}>
                Jaká je vaše firma?
              </h2>
              <span className={WHY}>Každý obor AI doporučuje jinak, podle toho zvolím dotazy na test.</span>
            </legend>
            {[...KINDS, OTHER_KIND].map((v) => (
              <Choice key={v} name="kind" value={v} checked={kind === v} onChange={setKind} />
            ))}
            {kind === OTHER_KIND && (
              <div className="pt-1">
                <label htmlFor="kind-other" className={labelClass}>
                  Jaký obor?
                </label>
                <input
                  id="kind-other"
                  type="text"
                  value={kindOther}
                  onChange={(e) => setKindOther(e.target.value)}
                  className={inputClass}
                  autoFocus
                />
              </div>
            )}
          </fieldset>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4">
            <h2 ref={headingRef} tabIndex={-1} className={HEAD}>
              Kam se vám ozvu?
            </h2>
            <p className="flex flex-wrap gap-x-2 border-l-2 border-gold pl-4 text-[15px] leading-[1.55] text-ink-2">
              <span>{needText}</span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span>{kindText}</span>
            </p>
            <div>
              <label htmlFor="cw-jmeno" className={labelClass}>
                Jméno
              </label>
              <input
                id="cw-jmeno"
                type="text"
                required
                autoComplete="name"
                value={jmeno}
                onChange={(e) => setJmeno(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cw-email" className={labelClass}>
                E-mail
              </label>
              <input
                id="cw-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cw-web" className={labelClass}>
                Web firmy
              </label>
              <p id="cw-web-hint" className="mb-2 text-[14px] leading-[1.5] text-muted">
                Pokud web máte. Jinak napište „nemám“.
              </p>
              <input
                id="cw-web"
                type="text"
                inputMode="url"
                required
                autoComplete="url"
                aria-describedby="cw-web-hint"
                placeholder="např. vasefirma.cz"
                value={web}
                onChange={(e) => setWeb(e.target.value)}
                // Adrese doplní https://; „nemám“ nebo jiný text bez tečky nechá, jak je
                onBlur={() => {
                  const v = web.trim();
                  if (v && /^[^\s]+\.[^\s]+$/.test(v) && !/^https?:\/\//i.test(v)) setWeb(`https://${v}`);
                }}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cw-popis" className={labelClass}>
                Chcete něco doplnit? <span className="text-muted">(nepovinné)</span>
              </label>
              <textarea
                id="cw-popis"
                rows={3}
                value={popis}
                onChange={(e) => setPopis(e.target.value)}
                className={inputClass}
              />
            </div>
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden"
            />
            <p className="text-[13px] text-ink-2">
              Odesláním formuláře souhlasíte se{" "}
              <Link href="/ochrana-osobnich-udaju" className="underline decoration-rule hover:decoration-ink">
                zpracováním osobních údajů
              </Link>
              .
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={(step === 1 && !canNext1) || (step === 2 && !canNext2) || status === "sending"}
          className={BTN}
        >
          {step < 3 ? "Pokračovat" : status === "sending" ? "Odesílám…" : "Odeslat"}
        </button>
        {step > 1 && (
          <button type="button" onClick={() => go(step - 1)} className={BACK}>
            Zpět
          </button>
        )}
      </div>

      {status === "error" && (
        <p className="text-[13px] text-muted" role="alert">
          Něco se nepovedlo. Zkuste to prosím znovu, nebo napište přímo na{" "}
          <a href="mailto:sezemska@searchstrategy.cz" className="underline decoration-rule">
            sezemska@searchstrategy.cz
          </a>
          .
        </p>
      )}
    </form>
  );
}
