import { DashList, FinalCta, LEAD } from "@/components/Ui";
import { Band, CatalogList, ServiceHero, Text } from "@/components/ServicePage";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Budování důvěryhodnosti | Eva Sezemská",
  description:
    "Recenze, katalogy, místní média a zmínky na jiných webech, aby AI věděla, že vám lidé věří. Měsíční spolupráce s pravidelným měřením doporučení.",
  path: "/sluzby/digital-authority",
});

export default function DigitalAuthority() {
  return (
    <div data-full-bleed>
      <ServiceHero
        crumbs={[{ label: "Domů", href: "/" }, { label: "Služby", href: "/sluzby" }, { label: "Budování důvěryhodnosti" }]}
        eyebrow="SEO pro AI vyhledávání"
        title="Budování důvěryhodnosti: aby o vaší dobré pověsti věděla i AI."
        facts={[
          ["cena", "Individuálně, obvykle jako měsíční spolupráce."],
          ["doba", "Minimálně 3 měsíce. AI reaguje na změny postupně, proto má smysl měřit delší dobu."],
        ]}
      >
        <p className={LEAD}>
          AI doporučuje hlavně firmy, o kterých píšou i jiné weby: recenze,
          katalogy, místní média a partneři. Pomáhám, aby se tam vaše pověst
          objevila a zůstala aktuální.
        </p>
      </ServiceHero>

      <Band tone="paper-2" label="01 – co dostanete" title="Co dostanete" intro={<Text>Každý měsíc:</Text>}>
        <DashList
          items={[
            "zopakuji test klíčových dotazů a ukážu, jak se počet doporučení mění,",
            "pomohu s recenzemi – jak o ně žádat a jak na ně odpovídat,",
            "udržím aktuální údaje na Googlu, Firmy.cz a v oborových katalozích,",
            "navrhnu, kde a jak získat zmínky mimo váš web (místní média, oborové portály, partneři),",
            "navrhnu obsah, který vaši odbornost dokládá – případové studie, reference s čísly,",
            "shrnu výsledky a domluvíme další kroky.",
          ]}
        />
      </Band>

      <Band label="02 – proč nestačí web" title="Proč nestačí jen váš web">
        <Text>
          Co o sobě napíšete jen na vlastním webu, tomu AI věří méně. Když
          totéž potvrzují recenze, katalogy, místní média a partneři, jmenuje
          vás častěji.
        </Text>
      </Band>

      <Band tone="paper-2" split={false} label="03 – co budujeme" title="Co budujeme">
        <CatalogList
          items={[
            { title: "Stejné údaje všude", text: "Název, adresa, telefon a nabídka se shodují na webu, na Googlu i v katalozích." },
            { title: "Recenze", text: "Pravidelně nové recenze a vaše odpovědi na ně." },
            { title: "Zmínky jinde", text: "Články v místních médiích, oborové portály a weby partnerů." },
            { title: "Důkazy odbornosti", text: "Případové studie a reference s konkrétními čísly." },
          ]}
        />
      </Band>

      <FinalCta number="04" title="Zjistěte, co o vás dnes píšou jiné weby.">
        Na konzultaci projdeme, kde o vaší firmě na internetu chybí zmínky.
      </FinalCta>
    </div>
  );
}
