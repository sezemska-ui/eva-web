import { DashList, FinalCta, LEAD } from "@/components/Ui";
import { Band, ServiceHero, Text } from "@/components/ServicePage";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Strategie AI viditelnosti | Eva Sezemská",
  description:
    "Strategický plán, co konkrétně opravit a v jakém pořadí, aby se z vaší firmy stala pro AI jasně rozpoznatelná a doporučovaná entita.",
  path: "/sluzby/ai-search-strategie",
});

export default function Strategie() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Služby", href: "/sluzby" }, { label: "Strategie AI viditelnosti" }]}
        eyebrow="SEO pro AI vyhledávání"
        title="Strategie AI viditelnosti: plán, co změnit, v jakém pořadí a proč."
        facts={[
          ["cena", "15 000–50 000 Kč podle rozsahu. Přesnou cenu stanovím podle výsledků auditu."],
          ["výstup", "Podklady připravené k vložení na web a plán kroků s prioritami."],
        ]}
      >
        <p className={LEAD}>
          Ze zjištění auditu připravím konkrétní podklady: co změnit na webu
          a v profilech, v jakém pořadí a proč právě tohle.
        </p>
      </ServiceHero>

      <Band
        tone="paper-2"
        label="01 – co dostanete"
        title="Co dostanete"
        intro={
          <Text>
            Strategie je rozpis opravy. Zjištění z auditu převedu na podklady, se
            kterými můžete vy nebo váš webmaster rovnou pracovat:
          </Text>
        }
      >
        <DashList
          items={[
            "návrh struktury webu – které stránky přidat, upravit nebo sloučit,",
            "hotové texty klíčových stránek, které odpovídají na skutečné otázky vašich zákazníků,",
            "podklady pro strukturovaná data – strojově čitelné údaje o firmě a nabídce pro vyhledávače a AI,",
            "doporučení pro profily na Googlu, Firmy.cz a dalších místech, odkud AI čerpá,",
            "témata dalšího obsahu a pořadí, v jakém je zpracovat.",
          ]}
        />
      </Band>

      <Band label="02 – kde být doporučeni" title="Kde chcete být doporučováni?">
        <Text>
          Nezačínám klíčovými slovy, ale situacemi, ve kterých se vaši
          zákazníci ptají AI. Třeba rodina, která hledá ubytování
          s programem pro děti, nebo majitel domu, který chce ověřenou firmu
          na fasádu. U každé situace řeším, co o vás AI musí vědět, aby vás
          jmenovala.
        </Text>
      </Band>

      <Band tone="paper-2" label="03 – co strategie řeší" title="Strategie řeší">
        <DashList
          items={[
            "situace a dotazy, ve kterých chcete být v odpovědích AI,",
            "pořadí kroků podle toho, co má největší dopad,",
            "strukturu webu a obsah,",
            "údaje o firmě, které si nesmí nikde odporovat,",
            "Profil firmy na Googlu a místní katalogy,",
            "recenze a zmínky na jiných webech,",
            "technické překážky,",
            "jak budeme měřit, jestli změny fungují.",
          ]}
        />
      </Band>

      <Band label="04 – výstup" title="Výstup">
        <Text>
          Hotové texty a podklady k vložení na web a plán kroků s prioritami.
          Podle něj změny provedete sami, s webmasterem, nebo v rámci implementace se mnou.
        </Text>
      </Band>

      <FinalCta number="05" title="Máte audit. Teď potřebujete plán.">
        Pojďme probrat, jak by mohla vypadat strategie pro vaši firmu.
      </FinalCta>
    </div>
  );
}
