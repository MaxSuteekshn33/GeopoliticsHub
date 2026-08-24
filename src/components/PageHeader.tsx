export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-base text-muted">{description}</p>}
      </div>
    </div>
  );
}

export function LastUpdated({ date }: { date: string }) {
  return <p className="text-xs text-muted">Last updated: {date}</p>;
}
