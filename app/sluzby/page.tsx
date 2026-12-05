import Link from "next/link";
import { FinalCta, LEAD, TEXT_LINK } from "@/components/Ui";
import { Band, ServiceHero } from "@/components/ServicePage";
import ServicePath from "@/components/ServicePath";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Služby — Eva Sezemská",
  description:
    "Úvodní konzultace, audit, strategie, implementace a budování důvěryhodnosti — kroky k tomu, aby vás vyhledávače a AI dohledaly, pochopily a doporučily.",
  path: "/sluzby",
});

export default function Sluzby() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Služby" }]}
        eyebrow="Služby / 00–04"
        title="Od prvního zjištění k dlouhodobé důvěryhodnosti."
      >
        <p className={LEAD}>
          Pomáhám firmám zjistit, co se děje ve chvíli, kdy jejich zákazník
          hledá bez znalosti jejich jména.
        </p>
        <p className={LEAD}>
          Testuji, jak je v těchto situacích vidí Google a AI, proč doporučují
          jiné firmy místo nich a co je potřeba změnit, aby se jejich značka
          stala dohledatelnou, pochopitelnou a doporučitelnou.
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
      </ServiceHero>

      <Band tone="paper-2" split={false} label="01 – jak vám mohu pomoci" title="SEO a AI viditelnost: jak vám mohu pomoci">
        <ServicePath tint />
      </Band>

      <FinalCta number="02" title="Kde začít?">
        Nevíte, proč vás zákazníci nenacházejí nebo nedostávají mezi
        doporučeními? Začněte konzultací. Zjistíme, jestli je pro vás dalším
        krokem audit AI viditelnosti.
      </FinalCta>
    </div>
  );
}
