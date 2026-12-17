// Jediný seznam článků sekce Z praxe. Používá ho přehled /field-notes
// i úvodní stránka, aby se názvy a data nemohly rozejít.

export type FieldNote = {
  href: string;
  title: string;
  // guide = průvodce, caseStudy = série o fotografce, audit = samostatné případové studie z auditů,
  // research = vlastní výzkumy napříč oborem nebo regionem (víc firem, ne jeden klient)
  group: "guide" | "caseStudy" | "audit" | "research";
  // Označení dílu v případové studii, např. „Díl 1/5“
  part?: string;
  // Jedna věta pro přehled /field-notes
  summary: string;
  datePublished: string; // RRRR-MM-DD
  dateModified: string; // RRRR-MM-DD, poslední commit, který měnil text článku
  // Obor a místo klienta nebo testu pro „spis“ zápisu, u průvodců chybí
  field?: string;
  // Čím se měřilo, jen u zápisů s vlastním testem
  method?: string;
  // Tři hlavní zjištění pro potenciálního klienta, jen z textu článku
  findings: [string, string, string];
};

export const fieldNotes: FieldNote[] = [
  {
    href: "/field-notes/cte-chatgpt-opravdu-vas-web",
    summary: "ChatGPT tvrdil, že web otevřel, záznamy serveru ukázaly něco jiného. Proč AI uvádí staré ceny a názvy služeb.",
    title: "Čte ChatGPT opravdu váš web, nebo jen jeho starou verzi?",
    group: "research",
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    field: "vlastní web · Mladá Boleslav",
    method: "ChatGPT, záznamy serveru",
    findings: [
      "ChatGPT web živě navštívil, a přesto uvedl názvy služeb, které na něm víc než měsíc nebyly.",
      "Jindy napsal, že stránku otevřel, ale server žádnou novou návštěvu nezaznamenal.",
      "Po změně cen nebo služeb upravte i profily mimo web a odpovědi AI znovu ověřte.",
    ],
  },
  {
    href: "/field-notes/ai-ubytovani-cesky-raj-pary-a-rodiny",
    summary: "Test 30 odpovědí tří AI nástrojů: párům doporučují hlavně hotely, rodinám penziony, a občas se spletou.",
    title: "Páry dostanou hotel, rodiny penzion: 30 odpovědí AI z Českého ráje",
    group: "research",
    part: "1. část ze 2",
    datePublished: "2026-11-19",
    dateModified: "2026-11-19",
    field: "ubytování · Český ráj",
    method: "ChatGPT, Přehled od AI v Googlu, Perplexity",
    findings: [
      "Stejný hotel může AI doporučit párům, a rodinám přitom skoro vůbec.",
      "AI dává přednost podnikům, o kterých jde říct jedna jasná věta pro jeden typ hosta a potvrzuje ji i někdo jiný.",
      "Pomáhá napsat na webu výslovně, pro koho podnik je, a dostat totéž i na další weby.",
    ],
  },
  {
    href: "/field-notes/jak-ai-doporucuje-firmu-na-cisteni-fasad",
    summary: "Audit 111 odpovědí AI ukázal, kdy AI místní firmu na čištění fasád doporučí a odkud o ní čerpá.",
    title: "Případová studie: Jak AI vyhledávače doporučují firmu na čištění fasád",
    group: "audit",
    datePublished: "2026-11-14",
    dateModified: "2026-11-14",
    field: "čištění fasád · Mladá Boleslav",
    method: "ChatGPT, Google Režim AI, Perplexity",
    findings: [
      "AI firmu doporučila, když zákazník hledal konkrétní službu, ale skoro nikdy, když chtěl ověřenou firmu.",
      "Neověřený profil na Firmy.cz se špatným oborem ji vyřadil z katalogu, ze kterého AI čerpala nejvíc.",
      "Když AI chyběly důkazy, domýšlela si, a to podkopává důvěru zákazníka.",
    ],
  },
  {
    href: "/field-notes/jak-funguje-ai-vyhledavani",
    summary: "Klasický Google dá seznam odkazů, AI rovnou odpověď s doporučením. Co to mění pro firmy.",
    title: "Jak funguje AI vyhledávání a čím se liší od klasického Googlu",
    group: "guide",
    datePublished: "2026-10-14",
    dateModified: "2026-10-14",
    findings: [
      "Google dá seznam odkazů, AI rovnou vybere a doporučí.",
      "Do SEO se vyplatí investovat dál, AI často hledá přes stejný vyhledávač.",
      "Nestačí být vidět, AI vás musí pochopit a věřit vám. Důvěra se buduje postupně.",
    ],
  },
  {
    href: "/field-notes/proc-ai-zamenila-identitu",
    summary: "Proč AI fotografku z Českého ráje nedoporučovala a jednou ji dokonce zaměnila za jinou osobu.",
    title: "Jak AI zaměnila identitu mé klientky a co to prozradilo o její viditelnosti",
    group: "caseStudy",
    part: "Díl 1/5",
    datePublished: "2026-08-20",
    dateModified: "2026-10-11",
    field: "fotografka · Český ráj",
    method: "ChatGPT, Přehled od AI v Googlu, Perplexity",
    findings: [
      "Kvalitní práce nestačí: AI dávala přednost jménům s delší historií a víc recenzemi.",
      "Google ji v Přehledu od AI zaměnil s jinou fotografkou stejného jména.",
      "Problém nebyl v portfoliu, ale ve webu: AI z něj nepoznala, kdo je, kde a co fotí.",
    ],
  },
  {
    href: "/field-notes/co-jsme-museli-nasadit",
    summary: "Jaká technická a strategická rozhodnutí udělala nový web čitelný pro AI.",
    title: "Nový web nestačí. Co jsme museli nasadit, aby ho AI vůbec „přečetla“",
    group: "caseStudy",
    part: "Díl 2/5",
    datePublished: "2026-09-01",
    dateModified: "2026-10-11",
    field: "fotografka · Český ráj",
    findings: [
      "Hezký web bez technického základu zůstává pro AI skoro neviditelný.",
      "Obecné fráze jako „kvalitní služby“ AI nic neřeknou, potřebuje konkrétní slova.",
      "Nejde o jednu opravu, ale o návazné kroky ověřené měřením.",
    ],
  },
  {
    href: "/field-notes/implementace-a-overeni",
    summary: "Jak se strategie dostala na živý web a co ukázalo ověření po nasazení.",
    title: "Strategie nestačí. Jak jsme ji dostali na živý web a co ukazuje ověření po nasazení.",
    group: "caseStudy",
    part: "Díl 3/5",
    datePublished: "2026-09-15",
    dateModified: "2026-10-11",
    field: "fotografka · Český ráj",
    findings: [
      "Strategie bez nasazení zůstane dokumentem, potřebuje webmastera a někoho, kdo hlídá pořadí kroků.",
      "Validátory po nasazení najdou chyby, které běžné proklikání přehlédne.",
      "Rychlost webu ovlivňuje i to, jak snadno vás AI přečte.",
    ],
  },
  {
    href: "/field-notes/vysledky-po-31-dnech",
    summary: "Po 31 dnech tři AI systémy doporučily fotografku ve 23 z 30 dotazů, na začátku jen v 6.",
    title: "Od záměny identity k 23 z 30 doporučení: případová studie AI viditelnosti po 31 dnech",
    group: "caseStudy",
    part: "Díl 4/5",
    datePublished: "2026-09-18",
    dateModified: "2026-10-11",
    field: "fotografka · Český ráj",
    method: "ChatGPT, Přehled od AI v Googlu, Perplexity",
    findings: [
      "Po 31 dnech ji AI doporučila ve 23 z 30 testů, na začátku v 6.",
      "Rozhodl souhrn změn: web jako zdroj pravdy, strukturovaná data a všude stejné údaje.",
      "Sociální sítě nestačí, AI potřebuje fakta přímo na vašem webu.",
    ],
  },
  {
    href: "/field-notes/jak-budovat-ai-viditelnost-v-case",
    summary: "Co dělat průběžně po technickém základu: obsah, recenze a lokální důvěryhodnost.",
    title: "Jak budovat AI viditelnost v čase",
    group: "caseStudy",
    part: "Díl 5/5",
    datePublished: "2026-10-04",
    dateModified: "2026-10-11",
    field: "fotografka · Český ráj",
    findings: [
      "Technický základ je jen první vrstva, pak přichází obsah, recenze a místní signály.",
      "Výsledky se liší podle dotazu, místa i AI nástroje, proto dává smysl průběžné měření.",
      "AI viditelnost je běh na dlouhou trať, ne jednorázová oprava.",
    ],
  },
];

export function getNote(href: string): FieldNote {
  const note = fieldNotes.find((n) => n.href === href);
  if (!note) throw new Error(`Článek ${href} chybí v lib/fieldNotes.ts`);
  return note;
}

// „2026-09-01“ → „1. 9. 2026“
export function formatNoteDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}. ${m}. ${y}`;
}

const byNewest = (a: FieldNote, b: FieldNote) => b.datePublished.localeCompare(a.datePublished);

// Průvodci od nejnovějšího
export const guides = fieldNotes.filter((n) => n.group === "guide").sort(byNewest);

// Výzkumy od nejnovějšího
export const research = fieldNotes.filter((n) => n.group === "research").sort(byNewest);

// Případové studie z auditů od nejnovější
export const audits = fieldNotes.filter((n) => n.group === "audit").sort(byNewest);

// Díly případové studie v pořadí čtení (podle data vydání)
export const caseStudy = fieldNotes
  .filter((n) => n.group === "caseStudy")
  .sort((a, b) => a.datePublished.localeCompare(b.datePublished));

// Typ zápisu pro štítek v přehledu
export const NOTE_KIND: Record<FieldNote["group"], string> = {
  research: "test",
  audit: "případová studie",
  caseStudy: "případová studie",
  guide: "průvodce",
};

// Evidenční kód zápisu, např. „ZP-04“
export function noteCode(href: string): string {
  return `ZP-${noteNumber(href)}`;
}

// Číslo zápisu podle pořadí vydání: nejstarší je zápis č. 01
export function noteNumber(href: string): string {
  const order = [...fieldNotes].sort((a, b) => a.datePublished.localeCompare(b.datePublished));
  return String(order.findIndex((n) => n.href === href) + 1).padStart(2, "0");
}

export function latestNotes(count: number): FieldNote[] {
  return [...fieldNotes].sort(byNewest).slice(0, count);
}
