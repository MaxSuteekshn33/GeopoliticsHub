import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowRight, BookOpen, Landmark, Globe2, Newspaper } from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { StatusBadge } from "@/components/StatusBadge";
import { CoverflowCarousel } from "@/components/ui/coverflow-carousel";
import Globe from "@/components/ui/globe";
import { terms } from "@/data/terms";
import { tradeAgreements } from "@/data/tradeAgreements";
import { organisations } from "@/data/organisations";
import { initiatives } from "@/data/initiatives";
import { news } from "@/data/news";
import { mbaTopics } from "@/data/mbaTopics";
import { countryGroups } from "@/data/countries";
import { homeHighlights } from "@/data/homeHighlights";

const START_HERE_STEPS = [
  { step: 1, label: "Understand basic geopolitical terms", href: "/learn" },
  { step: 2, label: "Understand trade agreements", href: "/learn?category=Trade+%26+Economics" },
  { step: 3, label: "Learn India's trade relationships", href: "/trade" },
  { step: 4, label: "Learn global organisations and alliances", href: "/organisations" },
  { step: 5, label: "Understand India's major strategic initiatives", href: "/initiatives" },
  { step: 6, label: "Follow current geopolitical developments", href: "/news" },
  { step: 7, label: "Prepare for GD/PI discussions", href: "/mba-mode" },
];

const POPULAR_TERM_SLUGS = ["fta", "cepa", "strategic-autonomy", "chokepoint", "de-risking", "global-south", "quad", "china-plus-one"];

export default function HomePage() {
  const popularTerms = POPULAR_TERM_SLUGS.map((slug) => terms.find((t) => t.slug === slug)).filter(Boolean);
  const featuredAgreements = tradeAgreements.filter((a) =>
    ["india-uae-cepa", "india-australia-ecta", "india-efta-tepa", "india-eu-fta"].includes(a.slug)
  );
  const featuredOrgs = organisations.filter((o) => ["nato", "wto", "quad", "brics", "asean", "g20"].includes(o.slug));
  const latestNews = news.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div
          className="pointer-events-none absolute -right-16 -top-16 opacity-[0.18] sm:-right-10 sm:top-1/2 sm:-translate-y-1/2 sm:opacity-25"
          aria-hidden="true"
        >
          <Globe size="340px" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Learn · Trade · News
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
            GEOPOLITICS, SIMPLIFIED.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            Understand the terms, agreements, organisations and events shaping the world.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar size="large" />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/learn"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink hover:opacity-90"
            >
              Start Learning
            </Link>
            <Link
              href="/news"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-accent hover:text-accent"
            >
              Explore Today&apos;s Geopolitics
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="overflow-hidden bg-background py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Around the World"
            title="This Week's Highlights"
            description="A mix of countries, alliances, initiatives and news shaping India's world right now — drag or use the arrow keys to browse."
          />
        </div>
        <div className="mt-8">
          <CoverflowCarousel slides={homeHighlights} showCaption showNavigation />
        </div>
      </section>

      {/* Start Here */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="New here?" title="Start Here" description="A guided path from zero to GD/PI-ready, one step at a time." />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {START_HERE_STEPS.map((s) => (
            <Link
              key={s.step}
              href={s.href}
              className="group flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 hover:border-accent"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent">
                {s.step}
              </span>
              <span className="text-sm font-medium text-foreground/90 group-hover:text-accent">{s.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Dashboard 4 cards */}
      <section className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <DashboardCard
              number="01"
              icon={BookOpen}
              title="Geopolitics Dictionary"
              description="Learn the terminology frequently used in international affairs."
              cta="Explore Terms"
              href="/learn"
            />
            <DashboardCard
              number="02"
              icon={Landmark}
              title="India & Trade"
              description="Explore India's FTAs, PTAs, CEPAs and other trade arrangements."
              cta="Explore Trade"
              href="/trade"
            />
            <DashboardCard
              number="03"
              icon={Globe2}
              title="Global Players"
              description="Understand organisations, alliances and institutions — UN, WTO, NATO, BRICS and more."
              cta="Explore Organisations"
              href="/organisations"
            />
            <DashboardCard
              number="04"
              icon={Newspaper}
              title="What's Happening?"
              description="Geopolitical developments, explained — why they matter and the India angle."
              cta="View Updates"
              href="/news"
            />
          </div>
        </div>
      </section>

      {/* India & Trade */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="Module 02" title="India & Trade" description="India's trade agreements, classified correctly — not everything is an FTA." cta={{ label: "Open India Trade Map", href: "/trade" }} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredAgreements.map((a) => (
            <Link key={a.slug} href={`/trade/${a.slug}`} className="rounded-2xl border border-border bg-surface p-5 hover:border-accent">
              <StatusBadge status={a.status} />
              <p className="mt-3 text-sm font-semibold text-foreground">{a.name}</p>
              <p className="mt-1 text-xs text-muted">{a.type} · {a.year}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Terms */}
      <section className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Vocabulary" title="Popular Terms" cta={{ label: "Browse the full dictionary", href: "/learn" }} />
          <div className="mt-8 flex flex-wrap gap-2.5">
            {popularTerms.map((t) => (
              <Link
                key={t!.slug}
                href={`/learn/${t!.slug}`}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground/80 hover:border-accent hover:text-accent"
              >
                {t!.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Global Organisations */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="Module 03" title="Who's Who in Global Affairs?" cta={{ label: "See all organisations", href: "/organisations" }} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredOrgs.map((o) => (
            <Link key={o.slug} href={`/organisations/${o.slug}`} className="rounded-2xl border border-border bg-surface p-5 hover:border-accent">
              <p className="text-sm font-semibold text-foreground">{o.name}</p>
              <p className="mt-1 text-xs text-muted">{o.category}</p>
              <p className="mt-2 line-clamp-2 text-xs text-foreground/70">{o.purpose}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* India's Strategic Initiatives */}
      <section className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Module 04" title="India's Geopolitical Toolkit" cta={{ label: "See all initiatives", href: "/initiatives" }} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Connectivity & Infrastructure", "Strategic & Diplomatic", "Economic & Industrial", "Long-Term Vision"].map((cat) => {
              const count = initiatives.filter((i) => i.category === cat).length;
              return (
                <Link
                  key={cat}
                  href={`/initiatives?category=${encodeURIComponent(cat)}`}
                  className="rounded-2xl border border-border bg-background p-5 hover:border-accent"
                >
                  <p className="text-sm font-semibold text-foreground">{cat}</p>
                  <p className="mt-1 text-xs text-muted">{count} initiatives</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MBA Placement Mode */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="Differentiator" title="MBA Placement Mode" description="Interview-ready cards: 30s and 60s answers, GD/PI questions, and 3 numbers to remember." cta={{ label: "Open MBA Mode", href: "/mba-mode" }} />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {mbaTopics.slice(0, 3).map((t) => (
            <Link key={t.slug} href={`/mba-mode#${t.slug}`} className="rounded-2xl border border-border bg-surface p-5 hover:border-accent">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">Today&apos;s Topic</p>
              <p className="mt-1 text-sm font-semibold text-foreground">{t.title}</p>
              <p className="mt-2 line-clamp-3 text-xs text-foreground/70">{t.thirtySecond}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest News */}
      <section className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Geopolitics Today" title="Latest Geopolitical News" cta={{ label: "View all updates", href: "/news" }} />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {latestNews.map((n) => (
              <Link key={n.slug} href={`/news#${n.slug}`} className="rounded-2xl border border-border bg-background p-5 hover:border-accent">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">{n.category}</p>
                <p className="mt-1.5 text-sm font-semibold text-foreground">{n.headline}</p>
                <p className="mt-2 line-clamp-2 text-xs text-foreground/70">{n.summary}</p>
              </Link>
            ))}
          </div>
          <a
            href="https://worldpulse-dashboard-gov9.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-between rounded-2xl border border-border bg-background p-5 hover:border-accent"
          >
            <div>
              <p className="text-sm font-semibold text-foreground">Open the live News Tracker</p>
              <p className="mt-1 text-xs text-muted">Real-time global news map with country-by-country coverage.</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
          </a>
        </div>
      </section>

      {/* India in One Page */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="India in One Page" title="India's World, Region by Region" description="A lightweight substitute for a full interactive map in this MVP — click a region to explore India's key relationships." cta={{ label: "See full India page", href: "/india" }} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {countryGroups.map((g) => (
            <Link key={g.region} href={`/india#${g.region.toLowerCase().replace(/\s+/g, "-")}`} className="rounded-2xl border border-border bg-surface p-5 hover:border-accent">
              <p className="text-sm font-semibold text-foreground">{g.region}</p>
              <p className="mt-1 text-xs text-muted">{g.countries.length} relationships</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  cta,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  cta?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
      {cta && (
        <Link href={cta.href} className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:opacity-80">
          {cta.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function DashboardCard({
  number,
  icon: Icon,
  title,
  description,
  cta,
  href,
}: {
  number: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  cta: string;
  href: string;
}) {
  return (
    <Link href={href} className="group flex flex-col rounded-2xl border border-border bg-background p-6 hover:border-accent">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-muted">{number}</span>
        <Icon className="h-5 w-5 text-accent" />
      </div>
      <p className="mt-4 text-base font-semibold text-foreground">{title}</p>
      <p className="mt-1.5 flex-1 text-sm text-muted">{description}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
        {cta} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
