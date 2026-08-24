import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { organisations, getOrganisationBySlug } from "@/data/organisations";
import { LastUpdated } from "@/components/PageHeader";
import { RelatedOrganisations } from "@/components/RelatedOrganisations";

export function generateStaticParams() {
  return organisations.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const org = getOrganisationBySlug(slug);
  if (!org) return {};
  return {
    title: org.name,
    description: org.purpose,
  };
}

export default async function OrganisationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const org = getOrganisationBySlug(slug);
  if (!org) notFound();

  return (
    <div>
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link href="/organisations" className="text-xs font-semibold uppercase tracking-wide text-accent">
            ← Who&apos;s Who
          </Link>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted">{org.category}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{org.name}</h1>
          <p className="mt-3 text-base text-foreground/80">{org.purpose}</p>
          <p className="mt-3 text-xs text-muted">
            Founded {org.founded} · {org.headquarters} · {org.members}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        <Block title="India's Relationship" accent>
          <p className="text-lg font-medium text-foreground">{org.indiaRelationship}</p>
        </Block>

        <Block title="Why It Matters">
          <p className="text-sm leading-relaxed text-foreground/85">{org.whyItMatters}</p>
        </Block>

        <Block title="Current Relevance">
          <p className="text-sm leading-relaxed text-foreground/85">{org.currentRelevance}</p>
        </Block>

        <Block title="Key Functions">
          <ul className="space-y-2">
            {org.keyFunctions.map((f) => (
              <li key={f} className="flex gap-2 text-sm leading-relaxed text-foreground/85">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </Block>

        {org.relatedOrganisations.length > 0 && (
          <Block title="">
            <RelatedOrganisations slugs={org.relatedOrganisations} />
          </Block>
        )}

        <LastUpdated date={org.lastUpdated} />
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
