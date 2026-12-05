import Link from "next/link";
import { FinalCta, LABEL, LEAD, TEXT_LINK } from "@/components/Ui";
import { Band, ServiceHero, Text } from "@/components/ServicePage";
import { PriceFaq } from "@/components/ServicePath";
import ServiceJourney from "@/components/ServiceJourney";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Služby — Eva Sezemská",
  description:
    "Úvodní konzultace, audit, strategie, implementace a budování důvěryhodnosti — kroky k tomu, aby vás vyhledávače a AI dohledaly, pochopily a doporučily.",
  path: "/sluzby",
});

// Skutečná čísla z případové studie /field-notes/vysledky-po-31-dnech (6 z 30 → 23 z 30)
const PROOF = [
  { label: "před změnou", n: 6, pct: "20 %", tone: "bg-ink" },
  { label: "po 31 dnech", n: 23, pct: "76,7 %", tone: "bg-gold" },
];

// 30 testů jako mřížka čtverečků: plné = doporučena
function Tests({ n, tone, label }: { n: number; tone: string; label: string }) {
  return (
    <div role="img" aria-label={`${label}: doporučena ve ${n} z 30 testů`} className="grid grid-cols-10 gap-1.5 sm:grid-cols-15">
      {Array.from({ length: 30 }, (_, i) => (
        <span key={i} className={`aspect-square ${i < n ? tone : "border border-rule"}`} />
      ))}
    </div>
  );
}

export default function Sluzby() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Služby" }]}
        eyebrow="Služby / 00–04"
        title="Cesta od první otázky k ověřenému výsledku."
        aside={
          <div className="flex flex-col gap-5">
            <p className={LEAD}>
              Nemusíte se zavázat ke všemu najednou. Po každém kroku víte víc a
              sami rozhodnete, jestli pokračovat. Každou změnu změříme stejnými
              dotazy a stejnými nástroji jako na začátku, takže výsledek uvidíte
              v číslech.
            </p>
            <p className={LEAD}>
              Někdy se tomu říká GEO (Generative Engine Optimization) nebo AEO.
              Já tomu říkám SEO pro AI vyhledávání.
            </p>
            <div>
              <Link href="/pro-koho" className={`inline-flex min-h-11 items-center text-base ${TEXT_LINK}`}>
                Pro koho pracuji
              </Link>
            </div>
          </div>
        }
      />

      <Band
        tone="navy"
        split={false}
        label="01 – cesta spolupráce"
        title="Pět kroků, po každém se rozhodujete vy."
        intro={
          <Text tone="navy">
            Od konzultace k prvnímu ověřenému výsledku obvykle 2–3 měsíce. Cenu, čas i výstup každého kroku znáte předem.
          </Text>
        }
      >
        <ServiceJourney />
      </Band>

      <Band
        tone="paper-2"
        label="02 – jak poznáte, že to funguje"
        title="Výsledek změříme stejnými dotazy před změnou i po ní."
        intro={
          <Text>
            Při auditu sestavím sadu dotazů, jaké kladou vaši zákazníci, a zadám
            je v ChatGPT, Perplexity a Přehledu od AI v Googlu. Odpovědi uložím
            jako doklad. Po změnách zadám stejné dotazy ve stejných nástrojích,
            takže výsledek vidíte v číslech, ne v dojmech.
          </Text>
        }
      >
        <figure className="flex flex-col gap-7 border border-rule bg-paper p-6 md:p-8">
          <p className={LABEL}>příklad z praxe – fotografka, Český ráj</p>
          {PROOF.map((p) => (
            <div key={p.label} className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-4">
                <span className={LABEL}>{p.label}</span>
                <span className="font-serif text-[28px] leading-none text-ink md:text-[34px]">
                  {p.n} <span className="text-[17px] text-muted md:text-[19px]">z 30</span>
                </span>
              </div>
              <Tests n={p.n} tone={p.tone} label={p.label} />
            </div>
          ))}
          <figcaption className="flex flex-col gap-3 border-t border-rule pt-5 text-[15px] leading-[1.6] text-ink-2">
            Stejná sada testů před změnou i po ní. Plný čtvereček znamená, že ji
            AI doporučila.
            <Link href="/field-notes/vysledky-po-31-dnech" className={`self-start ${TEXT_LINK}`}>
              Případová studie: od záměny identity k 23 z 30 doporučení
            </Link>
          </figcaption>
        </figure>
      </Band>

      <Band split={false} label="03 – ceny">
        <PriceFaq />
      </Band>

      <FinalCta number="04" title="Kde začít?">
        Nevíte, proč vás zákazníci nenacházejí nebo nedostávají mezi
        doporučeními? Začněte konzultací. Zjistíme, jestli je pro vás dalším
        krokem audit AI viditelnosti.
      </FinalCta>
    </div>
  );
}
