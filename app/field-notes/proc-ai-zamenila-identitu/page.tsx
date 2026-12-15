import Link from "next/link";
import { H1, H2, P, Section } from "@/components/Ui";
import { WhatThisMeans, AuthorBox, RelatedNotes } from "@/components/ArticleParts";
import { ArticleJsonLd, Breadcrumbs } from "@/components/Seo";
import NoteArticle, { NoteFindings } from "@/components/NoteArticle";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { getNote } from "@/lib/fieldNotes";

export const metadata: Metadata = pageMetadata({
  title: "Jak AI zaměnila identitu mé klientky | Eva Sezemská",
  description:
    "Případová studie z auditu AI viditelnosti: proč AI systémy klientku nedoporučily a jednou dokonce zaměnily za jinou osobu.",
  path: "/field-notes/proc-ai-zamenila-identitu",
  article: {
    publishedTime: getNote("/field-notes/proc-ai-zamenila-identitu").datePublished,
    modifiedTime: getNote("/field-notes/proc-ai-zamenila-identitu").dateModified,
  },
});

export default function Article() {
  return (
    <NoteArticle href="/field-notes/proc-ai-zamenila-identitu">
      <ArticleJsonLd
        headline="Jak AI zaměnila identitu mé klientky a co to prozradilo o její viditelnosti"
        description="Případová studie z auditu AI viditelnosti fotografky."
        url="/field-notes/proc-ai-zamenila-identitu"
      />
      <Section>
        <Breadcrumbs items={[{ label: "Domů", href: "/" }, { label: "Z praxe", href: "/field-notes" }, { label: "Jak AI zaměnila identitu" }]} />
        <H1>Jak AI zaměnila identitu mé klientky a co to prozradilo o její viditelnosti</H1>
        <P>
          Fotografka s kvalitním portfoliem a spokojenými klienty. A přesto ji
          tři testované AI systémy doporučí jen v 6 z 30 testů a jednou ji dokonce zamění
          za jinou osobu stejného jména. Případová studie z auditu, který
          ukázal, kde přesně se autorita v reálném světě ztrácí cestou do
          digitálního.
        </P>
      </Section>
      <NoteFindings href="/field-notes/proc-ai-zamenila-identitu" className="mb-14 lg:hidden" />

      <Section>
        <H2>Co o klientce AI říkala</H2>
        <P>
          Testování napříč ChatGPT, Přehledem od AI v Googlu a Perplexity ukázalo,
          že klientku nedoporučily v naprosté většině zadaných dotazů. Ve výsledcích se opakovaně objevovala jen 4–5 zavedených jmen s delší
          historií a víc recenzemi.
        </P>
        <P>
          Přehled od AI v Googlu navíc zaměnil identitu klientky s jinou
          fotografkou stejného jména. Jasný signál, že digitální entita
          nebyla dost jasně ukotvená.
        </P>
      </Section>

      <Section>
        <H2>Proč nestačí dobrá práce a portfolio</H2>
        <P>
          Problém nebyl v kvalitě práce ani v portfoliu. Byl v tom, že web
          nedával AI ani člověku jasně najevo, kdo klientka je, kde působí a
          jaký typ focení dělá: chyběl schema markup, title tag neobsahoval
          lokalitu, chyběly odborné články i FAQ.
        </P>
        <P>
          Nekonzistentní NAP údaje a nízký počet recenzí (oproti počtu
          reálných klientů) dál oslabovaly důvěryhodnost v očích AI systémů.
        </P>
        <P>
          Jak se to nakonec podařilo vyřešit a jaký to mělo dopad po měsíci
          provozu, popisuju v článku{" "}
          <Link href="/field-notes/vysledky-po-31-dnech" className="text-ink underline decoration-rule underline-offset-4 hover:decoration-ink">
            Od záměny identity k 23 z 30 doporučení
          </Link>
          .
        </P>
      </Section>

      <Section>
        <WhatThisMeans
          points={[
            "Kvalitní produkt nebo služba negarantuje, že vás AI doporučí. Bez čitelných signálů o vás AI prostě neví dost.",
            "I jedna nesrovnalost v datech (jméno, adresa, telefon) může znamenat, že vás AI zamění s někým jiným, nebo vás radši nezmíní vůbec.",
            "Chybějící struktura (schema markup, jasné nadpisy, lokalita v textu) dělá z kvalitního webu jen vizitku, ne zdroj pravdy pro AI.",
          ]}
        />
      </Section>

      <Section>
        <AuthorBox />
        <RelatedNotes
          current="/field-notes/proc-ai-zamenila-identitu"
          notes={[
            { title: "Co jsme museli nasadit, aby AI web přečetla", href: "/field-notes/co-jsme-museli-nasadit" },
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
