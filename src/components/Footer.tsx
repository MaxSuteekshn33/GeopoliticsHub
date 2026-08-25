import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface pb-24 lg:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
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
              { label: "News Tracker ↗", href: "https://worldpulse-dashboard-gov9.vercel.app/", external: true },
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

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((l) =>
          l.external ? (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground/80 hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ) : (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-foreground/80 hover:text-accent">
                {l.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </div>
  );
}
