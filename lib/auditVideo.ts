import { SITE_URL } from "@/components/SiteJsonLd";

// Ukázka aplikace s výsledky auditu: stejné video na úvodní stránce i na stránce auditu
export const AUDIT_VIDEO = {
  src: "/videos/ukazka-auditu-ai-viditelnosti.mp4",
  poster: "/images/ukazka-auditu-ai-viditelnosti.webp",
};

export const auditVideoSchema = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": `${SITE_URL}/sluzby/ai-search-visibility-audit#video`,
  name: "Ukázka výstupu auditu AI viditelnosti",
  description:
    "Ukázková webová aplikace s výsledky auditu AI viditelnosti pro fiktivní firmu: shrnutí, zjištění s doklady, výsledky testu v ChatGPT, Googlu a Perplexity, srovnání s konkurencí a seznam kroků.",
  thumbnailUrl: `${SITE_URL}${AUDIT_VIDEO.poster}`,
  contentUrl: `${SITE_URL}${AUDIT_VIDEO.src}`,
  uploadDate: "2026-11-15",
  duration: "PT58S",
  inLanguage: "cs",
  publisher: { "@id": `${SITE_URL}/#business` },
};
