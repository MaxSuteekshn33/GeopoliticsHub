"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { tradeAgreements } from "@/data/tradeAgreements";
import { AgreementStatus, AgreementType } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";
import { cn } from "@/lib/cn";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import { allAgreementSlides } from "@/lib/cardSlides";

const TYPES: AgreementType[] = ["FTA", "PTA", "CEPA", "CECA", "CECPA", "ECTA", "TEPA", "Regional Agreement"];
const STATUSES: AgreementStatus[] = ["In Force", "Signed", "Under Negotiation", "Proposed"];

export function TradeExplorer() {
  const [type, setType] = useState<AgreementType | "All">("All");
  const [status, setStatus] = useState<AgreementStatus | "All">("All");
  const [query, setQuery] = useState("");
  const slides = useMemo(() => allAgreementSlides(), []);

  const filtered = useMemo(() => {
    return tradeAgreements.filter((a) => {
      const matchesType = type === "All" || a.type === type;
      const matchesStatus = status === "All" || a.status === status;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q || a.name.toLowerCase().includes(q) || a.partners.some((p) => p.toLowerCase().includes(q));
      return matchesType && matchesStatus && matchesQuery;
    });
  }, [type, status, query]);

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">
        Swipe through all {slides.length} agreements — tap a card to open its profile
      </p>
      <div className="mt-4">
        <CoverflowCarousel slides={slides} showCaption showNavigation />
      </div>

      <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter agreements or partner…"
          className="h-11 w-full max-w-xs rounded-full border border-border bg-surface px-4 text-sm outline-none focus:border-accent"
        />
        <div className="flex items-center gap-3">
          <p className="text-xs text-muted">
            {filtered.length} of {tradeAgreements.length} agreements
          </p>
          <Link
            href="/trade/compare"
            className="rounded-full border border-accent px-3.5 py-1.5 text-xs font-semibold text-accent hover:bg-accent-soft"
          >
            Compare two →
          </Link>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          <FilterChip label="All types" active={type === "All"} onClick={() => setType("All")} />
          {TYPES.map((t) => (
            <FilterChip key={t} label={t} active={type === t} onClick={() => setType(t)} />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <FilterChip label="All statuses" active={status === "All"} onClick={() => setStatus("All")} />
          {STATUSES.map((s) => (
            <FilterChip key={s} label={s} active={status === s} onClick={() => setStatus(s)} />
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => (
          <Link
            key={a.slug}
            href={`/trade/${a.slug}`}
            className="flex flex-col rounded-2xl border border-border bg-surface p-5 hover:border-accent"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">{a.type}</p>
              <StatusBadge status={a.status} />
            </div>
            <p className="mt-2 text-sm font-semibold text-foreground">{a.name}</p>
            <p className="mt-1 text-xs text-foreground/60">{a.partners.join(", ")} · {a.year}</p>
            <p className="mt-2 line-clamp-2 text-xs text-foreground/70">{a.strategicImportance}</p>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-muted">No agreements match that search.</p>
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
