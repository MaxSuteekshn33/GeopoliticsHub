import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { tradeAgreements, getAgreementBySlug } from "@/data/tradeAgreements";
import { LastUpdated } from "@/components/PageHeader";
import { RelatedTerms } from "@/components/RelatedTerms";
import { StatusBadge } from "@/components/StatusBadge";

export function generateStaticParams() {
  return tradeAgreements.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const agreement = getAgreementBySlug(slug);
  if (!agreement) return {};
  return {
    title: agreement.name,
    description: agreement.strategicImportance,
  };
}

export default async function AgreementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agreement = getAgreementBySlug(slug);
  if (!agreement) notFound();

  return (
    <div>
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link href="/trade" className="text-xs font-semibold uppercase tracking-wide text-accent">
            ← India&apos;s Trade Map
          </Link>
          <div className="mt-4 flex items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">{agreement.type}</p>
            <StatusBadge status={agreement.status} />
          </div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{agreement.name}</h1>
          <p className="mt-3 text-base text-foreground/80">{agreement.strategicImportance}</p>
          <p className="mt-3 text-xs text-muted">
            {agreement.partners.join(", ")} · Signed {agreement.year} · {agreement.implementation}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        <Block title="India Impact" accent>
          <p className="text-lg font-medium text-foreground">{agreement.indiaImpact}</p>
        </Block>

        <Block title="Key Features">
          <ul className="space-y-2">
            {agreement.keyFeatures.map((f) => (
              <li key={f} className="flex gap-2 text-sm leading-relaxed text-foreground/85">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </Block>

        {agreement.tariffCoverage && (
          <Block title="Tariff Coverage">
            <p className="text-sm leading-relaxed text-foreground/85">{agreement.tariffCoverage}</p>
          </Block>
        )}

        <Block title="Key Sectors">
          <div className="flex flex-wrap gap-2">
            {agreement.keySectors.map((s) => (
              <span key={s} className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
                {s}
              </span>
            ))}
          </div>
        </Block>

        {agreement.relatedTerms.length > 0 && (
          <Block title="">
            <RelatedTerms slugs={agreement.relatedTerms} />
          </Block>
        )}

        <LastUpdated date={agreement.lastUpdated} />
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
