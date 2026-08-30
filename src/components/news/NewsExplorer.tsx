"use client";

import { useMemo, useState } from "react";
import { news } from "@/data/news";
import { NewsCategory } from "@/lib/types";
import { RelatedTerms } from "@/components/RelatedTerms";
import { cn } from "@/lib/cn";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { allNewsSlides } from "@/lib/cardSlides";

const CATEGORIES: NewsCategory[] = [
  "India",
  "Trade",
  "China",
  "USA",
  "Europe",
  "West Asia",
  "Russia-Ukraine",
  "Indo-Pacific",
  "South Asia",
  "Energy",
  "Global Economy",
];

export function NewsExplorer() {
  const [category, setCategory] = useState<NewsCategory | "All">("All");
  const slides = useMemo(() => allNewsSlides(), []);

  const filtered = useMemo(() => {
    return news.filter((n) => category === "All" || n.category === category);
  }, [category]);

  const usedCategories = useMemo(() => {
    const set = new Set(news.map((n) => n.category));
    return CATEGORIES.filter((c) => set.has(c));
  }, []);

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">
        Swipe through all {slides.length} stories — tap a card to open its context
      </p>
      <div className="mt-4">
        <CoverflowCarousel slides={slides} showCaption showNavigation />
      </div>

      <div className="mt-14 rounded-2xl border border-gold/40 bg-gold-soft px-4 py-3 text-xs text-foreground/80">
        These are hand-curated <strong>sample</strong> stories illustrating how news links back to the dictionary and trade
        database — not a live feed. Live news ingestion is planned for Phase 2.
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <FilterChip label="All" active={category === "All"} onClick={() => setCategory("All")} />
        {usedCategories.map((c) => (
          <FilterChip key={c} label={c} active={category === c} onClick={() => setCategory(c)} />
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {filtered.map((n) => (
          <article key={n.slug} className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent">
                {n.category}
              </span>
              <span className="text-xs text-muted">{n.source} · {n.publishedAt}</span>
            </div>
            <h2 className="mt-2 text-lg font-semibold text-foreground">{n.headline}</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/80">{n.summary}</p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Why It Matters</p>
                <ul className="mt-1.5 space-y-1.5">
                  {n.whyItMatters.map((w) => (
                    <li key={w} className="flex gap-2 text-xs leading-relaxed text-foreground/85">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">India Angle</p>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground/85">{n.indiaAngle}</p>
              </div>
            </div>

            {n.relatedTerms.length > 0 && (
              <div className="mt-4 border-t border-border pt-4">
                <RelatedTerms slugs={n.relatedTerms} />
              </div>
            )}
          </article>
        ))}
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-muted">No stories in this category yet.</p>
        )}
      </div>
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-xs font-medium",
        active ? "border-accent bg-accent text-accent-ink" : "border-border bg-surface text-foreground/80 hover:border-accent hover:text-accent"
      )}
    >
      {label}
    </button>
  );
}
