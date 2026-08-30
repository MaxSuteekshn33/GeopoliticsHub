"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { countryGroups } from "@/data/countries";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { allCountrySlides } from "@/lib/cardSlides";

export function CountriesExplorer() {
  const [query, setQuery] = useState("");
  const slides = useMemo(() => allCountrySlides(), []);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countryGroups;
    return countryGroups
      .map((g) => ({
        ...g,
        countries: g.countries.filter(
          (c) => c.name.toLowerCase().includes(q) || c.indiaRelationship.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.countries.length > 0);
  }, [query]);

  const totalCount = countryGroups.reduce((sum, g) => sum + g.countries.length, 0);
  const filteredCount = filteredGroups.reduce((sum, g) => sum + g.countries.length, 0);

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">
        Swipe through all {slides.length} relationships — tap a card to open its profile
      </p>
      <div className="mt-4">
        <CoverflowCarousel slides={slides} showCaption showNavigation />
      </div>

      <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter countries and regions…"
          className="h-11 w-full max-w-xs rounded-full border border-border bg-surface px-4 text-sm outline-none focus:border-accent"
        />
        <p className="text-xs text-muted">
          {filteredCount} of {totalCount} relationships
        </p>
      </div>

      <div className="mt-10 space-y-12">
        {filteredGroups.map((g) => (
          <div key={g.region} id={g.region.toLowerCase().replace(/\s+/g, "-")}>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">{g.region}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.countries.map((c) => (
                <Link
                  key={c.slug}
                  href={`/india/${c.slug}`}
                  className="rounded-2xl border border-border bg-surface p-5 hover:border-accent"
                >
                  <p className="text-sm font-semibold text-foreground">{c.name}</p>
                  <p className="mt-2 line-clamp-2 text-xs text-foreground/70">{c.indiaRelationship}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
        {filteredGroups.length === 0 && (
          <p className="py-12 text-center text-sm text-muted">No countries match that search.</p>
        )}
      </div>
    </div>
  );
}
