import Link from "next/link";
import { LABEL, TEXT_LINK } from "./Ui";

// Přímý odkaz na profil firmy na Googlu s recenzemi
export const GOOGLE_REVIEWS_HREF = "https://share.google/K6dCfHNYKXWieBgiI";

// Recenze jako světlá karta (i na navy): hvězdičky, citace, podpis, odkazy.
// Krátká citace je velkým Newsreaderem, celá recenze (long) běžnou velikostí textu.
export default function ReviewCard({
  quote,
  author,
  meta,
  studyHref,
  googleLabel = "Celá recenze na Googlu",
  long = false,
}: {
  quote: React.ReactNode;
  author: string;
  meta: string;
  studyHref?: string;
  googleLabel?: string;
  long?: boolean;
}) {
  return (
    <figure className="flex flex-col gap-5 border border-rule bg-paper p-6 sm:p-8">
      <p className="text-[20px] leading-none tracking-[0.12em] text-gold-text" aria-label="Hodnocení 5 z 5 hvězdiček">
        ★★★★★
      </p>
      <blockquote
        className={
          long
            ? "flex flex-col gap-4 font-serif text-[19px] leading-[1.55] text-ink md:text-[21px]"
            : "font-serif text-[26px] leading-[1.3] text-ink md:text-[30px] lg:text-[34px]"
        }
      >
        {typeof quote === "string" ? <p>{quote}</p> : quote}
      </blockquote>
      <figcaption className="flex flex-col gap-1 border-t border-rule pt-5">
        <span className="text-[17px] font-semibold text-ink">{author}</span>
        <span className={LABEL}>{meta}</span>
      </figcaption>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {studyHref && (
          <Link href={studyHref} className={`py-3 text-base ${TEXT_LINK}`}>
            Přečíst případovou studii
          </Link>
        )}
        <a
          href={GOOGLE_REVIEWS_HREF}
          target="_blank"
          rel="noopener"
          className="py-3 text-base font-medium text-ink-2 underline decoration-rule underline-offset-[6px] hover:text-ink hover:decoration-ink"
        >
          {googleLabel}
        </a>
      </div>
    </figure>
  );
}
