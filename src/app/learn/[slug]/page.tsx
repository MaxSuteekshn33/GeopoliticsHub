import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { terms, getTermBySlug } from "@/data/terms";
import { LastUpdated } from "@/components/PageHeader";
import { RelatedTerms } from "@/components/RelatedTerms";

export function generateStaticParams() {
  return terms.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const term = getTermBySlug(slug);
  if (!term) return {};
  return {
    title: term.name,
    description: term.oneLine,
  };
}

export default async function TermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = getTermBySlug(slug);
  if (!term) notFound();

  return (
    <div>
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link href="/learn" className="text-xs font-semibold uppercase tracking-wide text-accent">
            ← Geopolitics Dictionary
          </Link>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted">{term.category}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{term.name}</h1>
          <p className="mt-3 text-base text-foreground/80">{term.simpleDefinition}</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        <Block title="In One Line" accent>
          <p className="text-lg font-medium text-foreground">{term.oneLine}</p>
        </Block>

        <Block title="Why It Matters">
          <p className="text-sm leading-relaxed text-foreground/85">{term.whyItMatters}</p>
        </Block>

        <Block title="Real-World Example">
          <p className="text-sm leading-relaxed text-foreground/85">{term.example}</p>
        </Block>

        <Block title="India Context">
          <p className="text-sm leading-relaxed text-foreground/85">{term.indiaContext}</p>
        </Block>

        <Block title="Frequently Seen In">
          <div className="flex flex-wrap gap-2">
            {term.frequentlySeenIn.map((f) => (
              <span key={f} className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
                {f}
              </span>
            ))}
          </div>
        </Block>

        {term.relatedTerms.length > 0 && (
          <Block title="">
            <RelatedTerms slugs={term.relatedTerms} />
          </Block>
        )}

        <LastUpdated date={term.lastUpdated} />
      </div>
    </div>
  );
}

function Block({ title, children, accent }: { title: string; children: ReactNode; accent?: boolean }) {
  return (
    <div>
      {title && (
        <p className={`text-xs font-semibold uppercase tracking-wide ${accent ? "text-accent" : "text-muted"}`}>
          {title}
        </p>
      )}
      <div className="mt-2">{children}</div>
    </div>
  );
}
