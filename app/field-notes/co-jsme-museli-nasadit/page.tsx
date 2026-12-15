import Link from "next/link";
import { H1, H2, P, Section } from "@/components/Ui";
import { WhatThisMeans, AuthorBox, RelatedNotes } from "@/components/ArticleParts";
import { ArticleJsonLd, Breadcrumbs } from "@/components/Seo";
import NoteArticle, { NoteFindings } from "@/components/NoteArticle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getNote } from "@/lib/fieldNotes";

export const metadata: Metadata = pageMetadata({
  title: "Co jsme museli nasadit, aby AI web přečetla | Eva Sezemská",
  description:
    "Druhá část případové studie: jaká technická a strategická rozhodnutí dělají web čitelný pro AI systémy.",
  path: "/field-notes/co-jsme-museli-nasadit",
  article: {
    publishedTime: getNote("/field-notes/co-jsme-museli-nasadit").datePublished,
    modifiedTime: getNote("/field-notes/co-jsme-museli-nasadit").dateModified,
  },
});

export default function Article() {
  return (
    <NoteArticle href="/field-notes/co-jsme-museli-nasadit">
      <ArticleJsonLd
        headline="Nový web nestačí. Co jsme museli nasadit, aby ho AI vůbec „přečetla“"
        description="Případová studie o technickém a strategickém nasazení pro AI viditelnost."
        url="/field-notes/co-jsme-museli-nasadit"
      />
      <Section>
        <Breadcrumbs items={[{ label: "Domů", href: "/" }, { label: "Z praxe", href: "/field-notes" }, { label: "Co jsme museli nasadit" }]} />
        <H1>Nový web nestačí. Co jsme museli nasadit, aby ho AI vůbec „přečetla“</H1>
        <P>
          Nový, rychlý, hezký web na Next.js. A přesto by bez dalšího kroku
          zůstal pro AI systémy stejně neviditelný jako ten předchozí. Druhá
          část případové studie ukazuje, jaká konkrétní strategická
          rozhodnutí a technická opatření dělají rozdíl mezi webem pro lidi a
          webem, kterému AI rozumí.
        </P>
      </Section>
      <NoteFindings href="/field-notes/co-jsme-museli-nasadit" className="mb-14 lg:hidden" />

      <Section>
        <H2>Proč záleží na tom, jak je web postavený</H2>
        <P>
          Server-side rendering (SSR) zajišťuje, že AI crawler vidí obsah
          stránky stejně jako běžný návštěvník, na rozdíl od client-side
          renderingu, kde AI musí čekat, než se stránka „dokreslí“.
        </P>
      </Section>

      <Section>
        <H2>Jak AI říct, kdo jste: schema markup jako „občanský průkaz“</H2>
        <P>
          Strukturovaná data jasně, bez marketingové omáčky říkají AI, kdo
          jste, co nabízíte a kde vás najít. Nasazeny byly typy Person,
          LocalBusiness, OfferCatalog, FAQPage a další, včetně propojení na
          Wikidata pro ověření existence v reálném světě.
        </P>
      </Section>

      <Section>
        <H2>Drobnosti, podle kterých vás AI pozná</H2>
        <P>
          Title tagy a meta description musí obsahovat konkrétní, přirozeně
          formulovaná klíčová slova a lokalitu, ne obecné marketingové
          fráze. I obrázky mají vlastní SEO: popisné názvy souborů a
          jedinečný ALT text u každé fotky.
        </P>
        <P>
          Blog jako budoucí zdroj odborné autority dlouhodobě podporuje
          důvěryhodnost, kterou AI i lidé vyhodnocují jako důkaz skutečné
          expertízy. Konkrétní čísla, která tahle opatření přinesla po měsíci
          provozu, ukazuju v článku{" "}
          <Link href="/field-notes/vysledky-po-31-dnech" className="text-ink underline decoration-rule underline-offset-4 hover:decoration-ink">
            Od záměny identity k 23 z 30 doporučení
          </Link>
          .
        </P>
      </Section>

      <Section>
        <WhatThisMeans
          points={[
            "Vizuálně hezký web bez technického základu (schema, SSR, správné meta tagy) zůstává pro AI prakticky neviditelný.",
            "Klíčová slova musí být konkrétní a přirozená. Obecné fráze jako „kvalitní služby“ AI nic neřeknou.",
            "Strategie není jednorázová oprava, ale soubor návazných kroků, které se ověřují měřením v čase, ne odhadem.",
          ]}
        />
      </Section>

      <Section>
        <AuthorBox />
        <RelatedNotes
          current="/field-notes/co-jsme-museli-nasadit"
          notes={[
            { title: "Jak AI zaměnila identitu mé klientky", href: "/field-notes/proc-ai-zamenila-identitu" },
            { title: "Strategie nestačí: jak jsme ji dostali na živý web", href: "/field-notes/implementace-a-overeni" },
            { title: "Od záměny identity k 23 z 30 doporučení", href: "/field-notes/vysledky-po-31-dnech" },
            { title: "Jak budovat AI viditelnost v čase", href: "/field-notes/jak-budovat-ai-viditelnost-v-case" },
            { title: "Průvodce: Jak funguje AI vyhledávání", href: "/field-notes/jak-funguje-ai-vyhledavani" },
          ]}
        />
      </Section>
    </NoteArticle>
  );
}
