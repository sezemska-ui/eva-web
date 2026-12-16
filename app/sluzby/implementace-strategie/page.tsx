import { DashList, FinalCta, LEAD } from "@/components/Ui";
import { Band, CatalogList, ServiceHero, Text } from "@/components/ServicePage";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Implementace | Eva Sezemská",
  description:
    "Pomáhám dostat změny ze strategie na web. Rozdělíme si, co uděláte vy, co váš webmaster a co já, a nasazení koordinuji od struktury po Schema.org.",
  path: "/sluzby/implementace-strategie",
});

export default function Implementace() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Služby", href: "/sluzby" }, { label: "Implementace" }]}
        eyebrow="SEO pro AI vyhledávání"
        title="Implementace: bez ní strategie nic nezmění."
        facts={[["cena", "Podle rozsahu, vždy ji řeknu předem."]]}
      >
        <p className={LEAD}>
          Proto nekončím u doporučení. Ve spolupráci s vaším webmasterem
          pomáhám změny dostat na web, do profilu na Googlu a do katalogů. Na
          začátku si rozdělíme, co uděláte vy, co váš webmaster a co já.
        </p>
      </ServiceHero>

      <Band
        tone="paper-2"
        label="01 – co dostanete"
        title="Co dostanete"
        intro={
          <Text>
            Úpravy můžete udělat sami nebo s vaším webmasterem. Pokud nechcete řešit
            technické detaily, převezmu komunikaci s webmasterem za vás – vím, co
            přesně potřebuje, a ušetříte si vysvětlování i čas:
          </Text>
        }
      >
        <DashList
          items={[
            "předám webmasterovi zadání a podklady a zodpovím jeho dotazy,",
            "zkontroluji, že je vše nasazené správně (texty, strukturovaná data, technická nastavení),",
            "upravím profily na Googlu, Firmy.cz a dalších místech, pokud mi k nim dáte přístup,",
            "po nasazení ověřím, jak se změny projevují v odpovědích AI.",
          ]}
        />
      </Band>

      <Band label="02 – mezi vámi a webmasterem" title="Jsem mezi vámi a webmasterem.">
        <Text>
          Vám vysvětlím, co webmaster dělá a proč, bez technických slov.
          Webmasterovi dám přesné zadání: co, kde a v jakém tvaru.
        </Text>
        <Text>Nemusíte nic překládat ani hlídat a změny jsou na webu dřív.</Text>
      </Band>

      <Band tone="paper-2" split={false} label="03 – co nasazujeme" title="Co společně nasazujeme">
        <CatalogList
          items={[
            { title: "Technické základy", text: "Strukturovaná data (Schema.org), indexace, technické chyby a propojení stránek mezi sebou." },
            { title: "Obsah", text: "Stránky služeb a lokalit, odpovědi na časté otázky a články k tématům, na která se zákazníci ptají." },
            { title: "Lokální viditelnost", text: "Profil firmy na Googlu, jednotné údaje o firmě (název, adresa, telefon), místní katalogy a zdroje." },
            { title: "Čitelnost pro AI", text: "Přehledně uspořádané informace, všude stejné údaje o firmě a soubor llms.txt, pokud dává smysl." },
          ]}
        />
      </Band>

      <Band label="04 – méně změn" title="Méně změn, ale ty správné.">
        <Text>Neděláme všechno najednou. Začínáme tím, co má na doporučení AI největší vliv, a zbytek přijde na řadu potom.</Text>
      </Band>

      <FinalCta number="05" title="Máte strategii. Teď ji uvedeme do reality.">
        Pojďme probrat, jak by implementace mohla vypadat u vás.
      </FinalCta>
    </div>
  );
}
