import Link from "next/link";
import type { Metadata } from "next";
import { BTN_PRIMARY, LABEL, LEAD, WRAP } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Stránka nenalezena | Eva Sezemská",
  robots: { index: false, follow: true },
};

const NEXT = [
  { label: "Služby", href: "/sluzby" },
  { label: "Z praxe", href: "/field-notes" },
  { label: "O mně", href: "/o-mne" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function NotFound() {
  return (
    <div data-full-bleed>
      <section className={`${WRAP} pb-[clamp(80px,9vw,128px)] pt-[clamp(56px,7vw,112px)]`}>
        <div className="grid grid-cols-1 items-start gap-x-[clamp(48px,6vw,88px)] gap-y-14 lg:grid-cols-2">
          <div className="flex max-w-[760px] flex-col gap-[26px]">
            <p className={LABEL}>404</p>
            <h1 className="font-serif text-[36px] font-light leading-[1.08] tracking-[-0.01em] text-ink md:text-[clamp(40px,5vw,64px)]">
              Tahle stránka tady není.
            </h1>
            <p className={LEAD}>
              Možná byla přesunuta, nebo jste zadali adresu, která nikdy
              neexistovala. Zkuste se vrátit na začátek.
            </p>
            <Link href="/" className={`self-start ${BTN_PRIMARY}`}>
              Zpět na úvod
            </Link>
          </div>
          <nav aria-label="Kam dál" className="lg:pt-10">
            <p className={`mb-3 ${LABEL}`}>kam dál</p>
            <ol className="border-t border-rule">
              {NEXT.map((l, i) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group grid min-h-11 grid-cols-[40px_1fr_auto] items-baseline gap-3 border-b border-rule py-4"
                  >
                    <span className={LABEL}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-serif text-[22px] leading-[1.3] text-ink decoration-rule underline-offset-[5px] group-hover:underline">
                      {l.label}
                    </span>
                    <span aria-hidden="true" className="font-mono text-[15px] text-muted transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>
    </div>
  );
}
