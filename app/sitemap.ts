import type { MetadataRoute } from "next";

const BASE_URL = "https://www.searchstrategy.cz";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/sluzby",
    "/sluzby/ai-search-visibility-audit",
    "/sluzby/ai-search-strategie",
    "/sluzby/implementace-strategie",
    "/sluzby/digital-authority",
    "/sluzby/strategicka-konzultace",
    "/pro-koho",
    "/o-mne",
    "/faq",
    "/field-notes",
    "/field-notes/cte-chatgpt-opravdu-vas-web",
    "/field-notes/proc-ai-zamenila-identitu",
    "/field-notes/co-jsme-museli-nasadit",
    "/field-notes/implementace-a-overeni",
    "/field-notes/vysledky-po-31-dnech",
    "/field-notes/jak-budovat-ai-viditelnost-v-case",
    "/field-notes/jak-funguje-ai-vyhledavani",
    "/field-notes/jak-ai-doporucuje-firmu-na-cisteni-fasad",
    "/field-notes/ai-ubytovani-cesky-raj-pary-a-rodiny",
    "/kontakt",
    "/ochrana-osobnich-udaju",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
