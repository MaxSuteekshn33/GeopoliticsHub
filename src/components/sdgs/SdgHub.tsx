"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { sdgs } from "@/data/sdgs";
import { RelatedInitiatives } from "@/components/RelatedInitiatives";
import { cn } from "@/lib/cn";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { allSdgSlides } from "@/lib/cardSlides";

export function SdgHub() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);
  const slides = useMemo(() => allSdgSlides(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sdgs;
    return sdgs.filter(
      (s) => s.name.toLowerCase().includes(q) || s.simpleExplanation.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">
        Swipe through all {slides.length} goals — tap a card to jump to it
      </p>
      <div className="mt-4">
        <CoverflowCarousel slides={slides} showCaption showNavigation />
      </div>

      <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter goals…"
          className="h-11 w-full max-w-xs rounded-full border border-border bg-surface px-4 text-sm outline-none focus:border-accent"
        />
        <p className="text-xs text-muted">{filtered.length} of {sdgs.length} goals</p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {filtered.map((s) => {
          const isOpen = expanded === s.number;
          return (
            <div key={s.number} id={`sdg-${s.number}`} className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5">
              <button
                onClick={() => setExpanded(isOpen ? null : s.number)}
                className="flex w-full items-start justify-between gap-3 text-left"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-ink">
                    {s.number}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{s.name}</p>
                    <p className="mt-1 text-xs text-foreground/70">{s.simpleExplanation}</p>
                  </div>
                </div>
                <ChevronDown className={cn("mt-1 h-4 w-4 shrink-0 text-muted transition-transform", isOpen && "rotate-180")} />
              </button>

              {isOpen && (
                <div className="mt-4 space-y-4 border-t border-border pt-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">Key Targets</p>
                    <ul className="mt-2 space-y-1.5">
                      {s.keyTargets.map((t) => (
                        <li key={t} className="flex gap-2 text-xs leading-relaxed text-foreground/85">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-accent">India Relevance</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-foreground/85">{s.indiaRelevance}</p>
                  </div>
                  {s.relatedInitiatives.length > 0 && <RelatedInitiatives slugs={s.relatedInitiatives} />}
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-muted">No goals match that search.</p>
        )}
      </div>
    </div>
  );
}
