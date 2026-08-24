import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { countryGroups, getCountryBySlug } from "@/data/countries";
import { getAgreementBySlug } from "@/data/tradeAgreements";

export function generateStaticParams() {
  return countryGroups.flatMap((g) => g.countries.map((c) => ({ slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return {};
  return {
    title: `${country.name} — India's Relationship`,
    description: country.indiaRelationship,
  };
}

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) notFound();

  const relatedAgreements = country.relatedAgreements
    .map((s) => getAgreementBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div>
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Link href="/india" className="text-xs font-semibold uppercase tracking-wide text-accent">
            ← India&apos;s World
          </Link>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted">{country.region}</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{country.name}</h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
        <Block title="India's Relationship" accent>
          <p className="text-lg font-medium text-foreground">{country.indiaRelationship}</p>
        </Block>

        <Block title="Key Issues">
          <ul className="space-y-2">
            {country.keyIssues.map((issue) => (
              <li key={issue} className="flex gap-2 text-sm leading-relaxed text-foreground/85">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {issue}
              </li>
            ))}
          </ul>
        </Block>

        {relatedAgreements.length > 0 && (
          <Block title="Related Trade Agreements">
            <div className="flex flex-wrap gap-2">
              {relatedAgreements.map((a) => (
                <Link
                  key={a.slug}
                  href={`/trade/${a.slug}`}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground/80 hover:border-accent hover:text-accent"
                >
                  {a.name}
                </Link>
              ))}
            </div>
          </Block>
        )}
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
