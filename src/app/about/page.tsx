import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind GeopoliticsHub — an IIT Roorkee engineer's detour from UPSC into building a community of 6,500+ people around geopolitics, world history and philosophy.",
};

const CREDENTIALS = [
  "Maths nerd",
  "IITian — UG in Production & Industrial Engineering",
  "Sheer love for creativity",
  "8.635 CGPA from IIT Roorkee",
  "Marketing Head, Team Knox — IIT Roorkee's ATV fabrication team (rank 7, twice, in BAJA SAE Sales & Cost Evaluation)",
];

const REASONS = [
  {
    step: 1,
    title: "A history habit that never went away",
    body: "My love and passion for history got cemented further while preparing for the UPSC Civil Services examination — even though that particular dream didn't quite pan out in the end.",
  },
  {
    step: 2,
    title: "Naval Ravikant's advice, taken literally",
    body: "With UPSC out of the way, I took Naval Ravikant's line to heart:",
    quote: { text: "Find what feels like play to you but looks like work to others.", by: "Naval Ravikant" },
  },
  {
    step: 3,
    title: "Chasing my Nika moment",
    body: "Maybe I'm just trying to figure out my Nika moment.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-center sm:text-left">
            <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-3xl border border-border bg-background sm:h-44 sm:w-44">
              <Image
                src="/about/profile.jpg"
                alt="Suteekshn Mahajan"
                fill
                sizes="176px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">About</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Hey everyone :)
              </h1>
              <p className="mt-4 text-base leading-relaxed text-foreground/80">
                You are probably wondering why a
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
            {CREDENTIALS.map((c, i) => (
              <div
                key={c}
                className="flex items-start gap-3 rounded-2xl border border-border bg-background p-4"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent">
                  {i + 1}
                </span>
                <span className="text-sm text-foreground/85">{c}</span>
              </div>
            ))}
          </div>

          <p className="mt-8 text-lg font-medium leading-relaxed text-foreground">
            …is here writing and creating infographic and podcast series on{" "}
            <span className="text-accent">Geopolitics</span> and{" "}
            <span className="text-accent">World History</span> — with an occasional sprinkle of poetic
            philosophical write-ups.
          </p>
          <p className="mt-3 text-sm font-semibold text-muted">Not gonna lie, that is a very good question!!</p>
        </div>
      </section>

      {/* Reasons */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Well…</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Three reasons, roughly</h2>

        <div className="mt-8 space-y-6">
          {REASONS.map((r) => (
            <div key={r.step} className="flex gap-4 rounded-2xl border border-border bg-surface p-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-ink">
                {r.step}
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{r.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{r.body}</p>
                {r.quote && (
                  <blockquote className="mt-3 rounded-xl border border-gold/40 bg-gold-soft px-4 py-3 text-sm italic text-foreground/85">
                    &ldquo;{r.quote.text}&rdquo;
                    <footer className="mt-1 text-xs not-italic font-semibold text-muted">— {r.quote.by}</footer>
                  </blockquote>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Nika moment explainer */}
        <div className="mt-8 flex flex-col gap-6 rounded-2xl border border-accent/30 bg-accent-soft p-6 sm:flex-row sm:items-center">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-border bg-background sm:h-28 sm:w-28">
            <Image
              src="/about/nika-symbol.png"
              alt="Nika symbol"
              fill
              sizes="112px"
              className="object-contain p-3"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">What is a Nika moment?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
              That maybe something, or some opportunity, comes along the way of this self-growth-and-hard-work
              journey — or maybe I end up creating that opportunity for myself.
            </p>
          </div>
        </div>
      </section>

      {/* The journey: blog -> podcast */}
      <section className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">So here we are</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            From Medium posts to 1hr+ livestreams
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground/85">
            Having dreamt of UPSC but not gotten the results I desired, I started creating posts and analysis on
            geopolitics, world history and philosophy — first in blog format on Medium and LinkedIn, and now…
            drum roll…
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/85">
            too much of watching Chris Williamson, Naval Ravikant, Alex Hormozi and Raj Shamani, and here we are —
            making podcasts on YouTube and Instagram. For someone who says he tends to stammer, I think I&apos;m
            doing a pretty good job creating 1hr+ long livestreams on YouTube, trying to discuss and engage on
            geopolitics!!
          </p>

          <div className="mt-8 flex flex-col gap-6 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-center">
            <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-2xl border border-border sm:h-32 sm:w-52">
              <Image
                src="/about/verstappen.jpg"
                alt="Max Verstappen celebrating a race win"
                fill
                sizes="(min-width: 640px) 208px, 100vw"
                className="object-cover"
              />
            </div>
            <p className="text-sm italic leading-relaxed text-foreground/80">
              I am Suteekshn Mahajan — why does that sound like <span className="font-semibold text-foreground">&ldquo;I AM MAX VERSTAPPEN&rdquo;</span> in my head — and I am an overthinker who has tried to
              convert his curiosity and problem-solving skills into a community of 6,500+ people talking and
              interacting on geopolitics, world history and philosophy.
            </p>
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Once again — why am I here?</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Still figuring out my purpose
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/85">
          A straightforward answer is that I&apos;m still trying to figure out my purpose in life. Maybe I took a
          risky bet with UPSC, but hey —
        </p>
        <blockquote className="mt-4 rounded-xl border border-gold/40 bg-gold-soft px-5 py-4 text-base italic leading-relaxed text-foreground/90">
          &ldquo;You need to be right only ONE time — but to get that ONE time, you need to go out and do the hard
          bit.&rdquo;
          <footer className="mt-1.5 text-xs not-italic font-semibold text-muted">— Mark Cuban</footer>
        </blockquote>
        <p className="mt-4 text-sm leading-relaxed text-foreground/85">
          So I guess that&apos;s what I&apos;m doing right now — trying to find that ONE thing. My Nika moment.
        </p>

        <p className="mt-8 rounded-2xl border border-border bg-surface px-5 py-4 text-sm font-medium text-foreground/85">
          Anyways, if you&apos;ve read this About section all the way to here — you are a legend. 🫡
        </p>
      </section>

      {/* Closing bio + CTA */}
      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">About me</h2>
          <p className="mt-4 text-sm leading-relaxed text-foreground/85">
            I am Suteekshn Mahajan, an overthinker who has tried to convert his curiosity and problem-solving
            skills into building a community of{" "}
            <span className="font-semibold text-accent">6,500+ members</span> across multiple platforms — all
            talking and engaging on geopolitics, world history and philosophy. GeopoliticsHub is the next part of
            that same project: a place to make all of it easier to actually understand.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/learn"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink hover:opacity-90"
            >
              Explore GeopoliticsHub
            </Link>
            <Link
              href="/"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-accent hover:text-accent"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
