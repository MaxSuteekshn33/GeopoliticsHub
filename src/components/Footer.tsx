"use client";

import Link from "next/link";
import { useState } from "react";

export function Footer() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="mt-24 border-t border-border bg-surface pb-24 lg:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-12 grid gap-8 rounded-2xl border border-border bg-background p-8 sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">The Week in Geopolitics</p>
            <h3 className="mt-1 text-xl font-semibold text-foreground">Get the newsletter</h3>
            <p className="mt-1 text-sm text-muted">
              5 developments, 3 terms, 2 India stories, 1 trade update, 1 strategic insight, and 5 GD/PI
              questions — every week.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="flex flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="h-11 flex-1 rounded-full border border-border bg-surface px-4 text-sm outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="h-11 shrink-0 rounded-full bg-accent px-5 text-sm font-semibold text-white hover:opacity-90"
            >
              {submitted ? "Subscribed ✓" : "Subscribe"}
            </button>
          </form>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <span className="text-base font-semibold tracking-tight text-foreground">
              Geopolitics<span className="text-accent">Hub</span>
            </span>
            <p className="mt-2 text-xs text-muted">
              Before you read the geopolitical news, learn the language of geopolitics.
            </p>
          </div>
          <FooterColumn
            title="Learn"
            links={[
              { label: "Dictionary", href: "/learn" },
              { label: "Trade Agreements", href: "/trade" },
              { label: "Organisations", href: "/organisations" },
              { label: "Initiatives", href: "/initiatives" },
              { label: "SDGs", href: "/sdgs" },
            ]}
          />
          <FooterColumn
            title="India"
            links={[
              { label: "India's Trade", href: "/trade" },
              { label: "Country Relations", href: "/india" },
              { label: "Strategic Initiatives", href: "/initiatives" },
            ]}
          />
          <FooterColumn
            title="News"
            links={[
              { label: "Geopolitics Today", href: "/news" },
              { label: "Trade Comparison Tool", href: "/trade/compare" },
              { label: "FTA or Not? Quiz", href: "/quiz/fta-or-not" },
            ]}
          />
          <FooterColumn
            title="MBA Mode"
            links={[
              { label: "GD Prep", href: "/mba-mode?mode=GD+Prep" },
              { label: "PI Prep", href: "/mba-mode?mode=PI+Prep" },
              { label: "Business Awareness", href: "/mba-mode?mode=Business+Awareness" },
              { label: "About", href: "/about" },
            ]}
          />
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted">
          <p>
            Educational reference platform. Trade, organisation and initiative pages carry a &ldquo;Last
            updated&rdquo; date — verify time-sensitive details (status, membership, figures) against
            primary sources (MEA, Ministry of Commerce, WTO, official communiqués) before citing them.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-foreground/80 hover:text-accent">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
