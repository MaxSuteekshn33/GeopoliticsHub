import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { initiatives, getInitiativeBySlug } from "@/data/initiatives";
import { LastUpdated } from "@/components/PageHeader";
import { RelatedTerms } from "@/components/RelatedTerms";

export function generateStaticParams() {
  return initiatives.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const initiative = getInitiativeBySlug(slug);
  if (!initiative) return {};
  return {
    title: initiative.name,
    description: initiative.objective,
  };
}

export default async function InitiativePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const initiative = getInitiativeBySlug(slug);
  if (!initiative) notFound();

  return (
    <div>
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link href="/initiatives" className="text-xs font-semibold uppercase tracking-wide text-accent">
            ← India&apos;s Geopolitical Toolkit
          </Link>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted">{initiative.category}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{initiative.name}</h1>
          <p className="mt-3 text-base text-foreground/80">{initiative.objective}</p>
          <p className="mt-3 text-xs text-muted">Launched {initiative.launchYear}</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        <Block title="India Context" accent>
          <p className="text-lg font-medium text-foreground">{initiative.indiaContext}</p>
        </Block>

        <Block title="Why It Matters">
          <p className="text-sm leading-relaxed text-foreground/85">{initiative.importance}</p>
        </Block>

        {initiative.relatedTerms.length > 0 && (
          <Block title="">
            <RelatedTerms slugs={initiative.relatedTerms} />
          </Block>
        )}

        <LastUpdated date={initiative.lastUpdated} />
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
