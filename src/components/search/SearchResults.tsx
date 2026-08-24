"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { search } from "@/lib/search";

export function SearchResults() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => search(query, 50), [query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search terms, agreements, organisations, initiatives, SDGs…"
        autoFocus
        className="h-12 w-full rounded-full border border-border bg-surface px-5 text-sm outline-none focus:border-accent"
      />

      <p className="mt-4 text-xs text-muted">
        {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"} for "${query}"` : "Start typing to search."}
      </p>

      <div className="mt-6 space-y-2">
        {results.map((r) => (
          <Link
            key={`${r.type}-${r.slug}`}
            href={r.href}
            className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4 hover:border-accent"
          >
            <span className="mt-0.5 shrink-0 rounded border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
              {r.type}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-foreground">{r.title}</span>
              <span className="block truncate text-xs text-muted">{r.subtitle}</span>
            </span>
          </Link>
        ))}
        {query.trim() && results.length === 0 && (
          <p className="py-12 text-center text-sm text-muted">No results. Try a different term.</p>
        )}
      </div>
    </div>
  );
}
