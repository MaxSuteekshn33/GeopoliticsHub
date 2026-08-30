"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { search } from "@/lib/search";
import { cn } from "@/lib/cn";

export function SearchBar({
  size = "default",
  placeholder = "Search FTA, NATO, WTO, Sagarmala, BRICS…",
  autoFocus = false,
}: {
  size?: "default" | "large";
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => (query.trim() ? search(query, 8) : []), [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function goToResults() {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          goToResults();
        }}
        className={cn(
          "flex items-center gap-3 rounded-full border border-border bg-surface px-4",
          size === "large" ? "h-14 px-5" : "h-11"
        )}
      >
        <Search className={cn("shrink-0 text-muted", size === "large" ? "h-5 w-5" : "h-4 w-4")} />
        <input
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          className={cn(
            "w-full bg-transparent outline-none placeholder:text-muted",
            size === "large" ? "text-base" : "text-sm"
          )}
        />
        {query && (
          <button
            type="submit"
            className="shrink-0 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-ink hover:opacity-90"
          >
            Search
          </button>
        )}
      </form>

      {open && results.length > 0 && (
        <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
          {results.map((r) => (
            <button
              key={`${r.type}-${r.slug}`}
              onClick={() => {
                router.push(r.href);
                setOpen(false);
                setQuery("");
              }}
              className="flex w-full items-start gap-3 border-b border-border/60 px-4 py-3 text-left last:border-b-0 hover:bg-accent-soft"
            >
              <span className="mt-0.5 shrink-0 rounded border border-border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
                {r.type}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-foreground">{r.title}</span>
                <span className="block truncate text-xs text-muted">{r.subtitle}</span>
              </span>
            </button>
          ))}
          <button
            onClick={goToResults}
            className="block w-full bg-accent-soft px-4 py-2.5 text-left text-xs font-semibold text-accent hover:opacity-80"
          >
            See all results for &ldquo;{query}&rdquo;
          </button>
        </div>
      )}
    </div>
  );
}
