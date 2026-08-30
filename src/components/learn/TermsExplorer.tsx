"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { terms } from "@/data/terms";
import { TermCategory } from "@/lib/types";
import { cn } from "@/lib/cn";

const CATEGORIES: TermCategory[] = [
  "Trade & Economics",
  "Geopolitics",
  "Diplomacy",
  "Security",
  "International Development",
];

export function TermsExplorer() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as TermCategory | null) ?? "All";
  const [category, setCategory] = useState<TermCategory | "All">(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return terms.filter((t) => {
      const matchesCategory = category === "All" || t.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q || t.name.toLowerCase().includes(q) || t.oneLine.toLowerCase().includes(q) || t.simpleDefinition.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter terms…"
          className="h-11 w-full max-w-xs rounded-full border border-border bg-surface px-4 text-sm outline-none focus:border-accent"
        />
        <p className="text-xs text-muted">{filtered.length} of {terms.length} terms</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <FilterChip label="All" active={category === "All"} onClick={() => setCategory("All")} />
        {CATEGORIES.map((c) => (
          <FilterChip key={c} label={c} active={category === c} onClick={() => setCategory(c)} />
        ))}
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <Link key={t.slug} href={`/learn/${t.slug}`} className="rounded-2xl border border-border bg-surface p-5 hover:border-accent">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">{t.category}</p>
            <p className="mt-1.5 text-sm font-semibold text-foreground">{t.name}</p>
            <p className="mt-2 line-clamp-2 text-xs text-foreground/70">{t.oneLine}</p>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-muted">No terms match that search.</p>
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
