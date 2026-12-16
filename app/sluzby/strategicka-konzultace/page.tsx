import Image from "next/image";
import { LEAD, StepList } from "@/components/Ui";
import { Band, ServiceHero, Text } from "@/components/ServicePage";
import ReviewCard from "@/components/ReviewCard";
import ConsultationForm from "@/components/ConsultationForm";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Úvodní konzultace | Eva Sezemská",
  description:
    "Individuální 60minutová konzultace pro firmy, které nevědí, kde začít s viditelností ve vyhledávání a AI, a potřebují doporučení dalšího kroku.",
  path: "/sluzby/strategicka-konzultace",
});

export default function StrategickaKonzultace() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Služby", href: "/sluzby" }, { label: "Úvodní konzultace" }]}
        eyebrow="SEO pro AI vyhledávání"
        title="Úvodní konzultace: 60 minut na to, abychom zjistili, kde začít."
        facts={[
          [
            "cena",
            <>
              <span className="font-serif text-[22px]">4 500 Kč</span> nejsem plátce DPH
            </>,
          ],
          ["délka a forma", "60 minut · online nebo osobně"],
          ["audit", "Pokud budete pokračovat auditem AI viditelnosti, cenu konzultace odečtu z ceny auditu."],
        ]}
      >
        <p className={LEAD}>
          Někdy stačí jeden rozhovor, aby bylo jasné, kde je skutečný problém
          a jaký další krok dává smysl.
        </p>
      </ServiceHero>

      <Band
        tone="paper-2"
        label="01 – proč tato cena"
        title="Proč tato cena"
        intro={
          <Text>
            Na každou konzultaci se připravuji dvě až dvě a půl hodiny předem.
            Projdu váš web, profil na Googlu a otestuji, jak vás dnes vidí AI. Na
            schůzku tak nepřicházím s prázdnýma rukama, ale s prvními zjištěními
            o vaší firmě.
          </Text>
        }
      >
        <Image
          src="/images/konzultace-priprava.webp"
          alt="Eva Sezemská, AI Search Strategist, při přípravě na konzultaci: poznámkový blok, káva a notebook na stole"
          width={680}
          height={533}
          sizes="(max-width: 768px) 100vw, 560px"
          className="h-auto w-full max-w-[560px]"
        />
      </Band>

      <Band label="02 – vždy první krok" title="Konzultace je vždy první krok">
        <Text>
          Zjistíme, kde je skutečný problém a jaký další krok dává smysl. A obě
          strany zjistíme, jestli si sedneme. Pokud vám nebudu umět pomoct,
          řeknu vám to rovnou.
        </Text>
      </Band>

      <Band tone="paper-2" label="03 – pro koho" title="Pro koho je konzultace vhodná">
        <Text>
          Pokud si nejste jistí, zda potřebujete Audit, Strategii nebo rovnou
          Implementaci, konzultace vám pomůže se zorientovat dřív, než do
          něčeho investujete.
        </Text>
      </Band>

      <Band label="04 – průběh hodiny" title="Co se v hodině stane">
        <StepList
          steps={[
            "Popíšete mi svou situaci a to, co vás trápí.",
            "Podívám se s vámi na to, jak vás dnes vidí vyhledávače a AI.",
            "Doporučím, jaký další krok dává v tuto chvíli smysl.",
          ]}
        />
      </Band>

      <Band tone="navy" split={false} label="05 – recenze">
        <div className="max-w-[760px]">
          <ReviewCard
            long
            author="Michaela Čížková"
            meta="fotografka"
            googleLabel="recenze na Googlu"
            quote={
              <>
                <p>
                  „S Evou Sezemskou jsem spolupracovala na vylepšení svého webu a
                  její práci mohu jedině doporučit. Díky jejím odborným znalostem v
                  oblasti SEO, AI Search a optimalizace webu se jí podařilo společně
                  s IT specialistou dotáhnout můj web k dokonalosti.
                </p>
                <p>
                  Velmi oceňuji její profesionalitu, flexibilitu, pracovitost a
                  důraz na každý detail. Čas věnovaný spolupráci byl vždy maximálně
                  efektivně využitý a výsledky její práce mají skutečný přínos pro
                  mé podnikání. Díky jejímu úsilí je můj web lépe dohledatelný a mám
                  větší šanci oslovit nové klienty.
                </p>
                <p>
                  Pokud hledáte někoho, kdo své práci opravdu rozumí, přemýšlí nad
                  věcmi v souvislostech a odvádí svou práci s maximální péčí, Evu
                  mohu jedině doporučit. Děkuji za skvělou spolupráci! :)“
                </p>
              </>
            }
          />
        </div>
      </Band>

      <Band split={false} label="06 – první krok">
        <div className="max-w-[760px]">
          <ConsultationForm />
        </div>
      </Band>
    </div>
  );
}
