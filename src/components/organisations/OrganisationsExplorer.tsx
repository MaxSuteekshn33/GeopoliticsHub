"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { organisations } from "@/data/organisations";
import { OrgCategory } from "@/lib/types";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { allOrgSlides } from "@/lib/cardSlides";

const CATEGORIES: OrgCategory[] = [
  "International Institutions",
  "Political & Strategic Groups",
  "Economic & Trade Blocs",
  "Energy Organisations",
];

export function OrganisationsExplorer() {
  const [query, setQuery] = useState("");
  const slides = useMemo(() => allOrgSlides(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return organisations;
    return organisations.filter(
      (o) => o.name.toLowerCase().includes(q) || o.fullForm.toLowerCase().includes(q) || o.purpose.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">
        Swipe through all {slides.length} organisations — tap a card to open its profile
      </p>
      <div className="mt-4">
        <CoverflowCarousel slides={slides} showCaption showNavigation />
      </div>

      <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter organisations…"
          className="h-11 w-full max-w-xs rounded-full border border-border bg-surface px-4 text-sm outline-none focus:border-accent"
        />
        <p className="text-xs text-muted">
          {filtered.length} of {organisations.length} organisations
        </p>
      </div>

      <div className="mt-10 space-y-12">
        {CATEGORIES.map((category) => {
          const group = filtered.filter((o) => o.category === category);
          if (group.length === 0) return null;
          return (
            <div key={category}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">{category}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/organisations/${o.slug}`}
                    className="rounded-2xl border border-border bg-surface p-5 hover:border-accent"
                  >
                    <p className="text-sm font-semibold text-foreground">{o.name}</p>
                    <p className="mt-1 text-xs text-foreground/60">{o.headquarters}</p>
                    <p className="mt-2 line-clamp-2 text-xs text-foreground/70">{o.purpose}</p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-muted">No organisations match that search.</p>
        )}
      </div>
    </div>
  );
}
