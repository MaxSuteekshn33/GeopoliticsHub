"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { mbaTopics, MbaMode } from "@/data/mbaTopics";
import { RelatedTerms } from "@/components/RelatedTerms";
import { cn } from "@/lib/cn";

const MODES: MbaMode[] = ["GD Prep", "PI Prep", "Business Awareness"];

export function MbaModeExplorer() {
  const [mode, setMode] = useState<MbaMode>("GD Prep");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => mbaTopics.filter((t) => t.modes.includes(mode)), [mode]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {MODES.map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium",
              mode === m ? "border-accent bg-accent text-accent-ink" : "border-border bg-surface text-foreground/80 hover:border-accent hover:text-accent"
            )}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {filtered.map((t) => {
          const isOpen = expanded === t.slug;
          return (
            <div key={t.slug} className="rounded-2xl border border-border bg-surface p-5">
              <button onClick={() => setExpanded(isOpen ? null : t.slug)} className="flex w-full items-start justify-between gap-3 text-left">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">Interview Ready</p>
                  <p className="mt-1 text-base font-semibold text-foreground">{t.title}</p>
                </div>
                <ChevronDown className={cn("mt-1 h-4 w-4 shrink-0 text-muted transition-transform", isOpen && "rotate-180")} />
              </button>

              {!isOpen && (
                <ul className="mt-3 space-y-1">
                  {t.knowThese.slice(0, 2).map((k) => (
                    <li key={k} className="flex gap-2 text-xs leading-relaxed text-foreground/70">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {k}
                    </li>
                  ))}
                </ul>
              )}

              {isOpen && (
                <div className="mt-4 space-y-5 border-t border-border pt-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">Know These</p>
                    <ul className="mt-2 space-y-1.5">
                      {t.knowThese.map((k) => (
                        <li key={k} className="flex gap-2 text-sm leading-relaxed text-foreground/85">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {k}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-border bg-background/60 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-accent">30-Second Answer</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-foreground/85">{t.thirtySecond}</p>
                    </div>
                    <div className="rounded-xl border border-border bg-background/60 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-accent">60-Second Answer</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-foreground/85">{t.sixtySecond}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted">GD Question</p>
                      <p className="mt-1.5 text-sm italic text-foreground/85">&ldquo;{t.gdQuestion}&rdquo;</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted">PI Question</p>
                      <p className="mt-1.5 text-sm italic text-foreground/85">&ldquo;{t.piQuestion}&rdquo;</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">3 Numbers to Remember</p>
                    <ul className="mt-2 space-y-1.5">
                      {t.numbersToRemember.map((n) => (
                        <li key={n} className="flex gap-2 text-sm font-medium leading-relaxed text-foreground">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {t.relatedTerms.length > 0 && (
                    <div className="border-t border-border pt-4">
                      <RelatedTerms slugs={t.relatedTerms} />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && <p className="py-12 text-center text-sm text-muted">No topics tagged for this mode yet.</p>}
      </div>
    </div>
  );
}
