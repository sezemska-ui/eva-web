"use client";

import { useEffect, useState } from "react";

// Obsah zápisu na okraji: posbírá podnadpisy článku, dá jim kotvy a zvýrazní ten, u kterého čtenář je.
type Item = { id: string; text: string; n: string };

function slug(t: string) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export default function NoteToc() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const hs = [...document.querySelectorAll<HTMLHeadingElement>(".note-body h2:not([data-no-count])")];
    const list = hs.map((h, i) => {
      if (!h.id) h.id = slug(h.textContent || "") || `cast-${i + 1}`;
      return { id: h.id, text: (h.textContent || "").trim(), n: String(i + 1).padStart(2, "0") };
    });
    // Až v dalším snímku, ať se obsah nevykresluje dvakrát hned při načtení
    const raf = requestAnimationFrame(() => setItems(list));
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    hs.forEach((h) => io.observe(h));
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  if (items.length < 2) return null;
  return (
    <nav aria-label="Osnova zápisu" className="hidden flex-col gap-3 lg:flex">
      <p className="font-mono text-[13px] tracking-[0.04em] text-muted">osnova</p>
      <ol className="flex flex-col gap-2">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={active === it.id ? "true" : undefined}
              className={`flex gap-3 text-[14px] leading-[1.45] transition-colors duration-200 hover:text-ink ${
                active === it.id ? "text-ink" : "text-muted"
              }`}
            >
              <span className="flex-none font-mono text-[12px] pt-[2px]">{it.n}</span>
              <span>{it.text}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
