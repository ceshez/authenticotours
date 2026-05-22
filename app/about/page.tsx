import { Globe2, HeartHandshake, ShieldCheck, UsersRound } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { CTASection } from "@/components/public/cta-section";

const values = [
  {
    title: "Local knowledge",
    description:
      "We plan routes with real local context, weather patterns, and practical timing.",
    icon: Globe2,
  },
  {
    title: "Traveler trust",
    description:
      "Clear expectations, transparent inclusions, and responsive communication in every step.",
    icon: ShieldCheck,
  },
  {
    title: "Human service",
    description:
      "We adapt recommendations to families, couples, and groups with personal attention.",
    icon: HeartHandshake,
  },
];

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.14em] text-secondary">About us</p>
          <h1 className="text-4xl font-semibold">
            A Costa Rican team built around trust and authentic experiences
          </h1>
          <p className="text-sm leading-7 text-body-muted">
            Authenticotours started with one goal: help travelers explore Costa
            Rica with confidence, supported by local specialists who care about
            details as much as memories.
          </p>
        </div>
        <div
          className="min-h-72 rounded-xl border border-strong bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1300&q=80)",
          }}
        />
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 pt-3 sm:px-6 lg:grid-cols-2">
        <article className="space-y-3 rounded-xl border border-border bg-card p-5">
          <h2 className="text-2xl font-semibold">Our story</h2>
          <p className="text-sm leading-7 text-body-muted">
            We are based in Costa Rica and work directly with trusted guides,
            transport teams, and local hosts. Instead of selling one-size-fits-all
            packages, we focus on curated, practical planning for each traveler.
          </p>
        </article>
        <article className="space-y-3 rounded-xl border border-border bg-card p-5">
          <h2 className="text-2xl font-semibold">Traveler promise</h2>
          <p className="text-sm leading-7 text-body-muted">
            You will always get clear tour details, realistic timing, and direct
            support before and during your trip. No hidden surprises, no aggressive
            sales pressure.
          </p>
        </article>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-4 px-4 pt-12 sm:px-6">
        <h2 className="text-3xl font-semibold">What we stand for</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-xl border border-border bg-card px-5 py-5"
            >
              <value.icon className="size-5 text-primary" />
              <h3 className="mt-3 text-lg font-semibold">{value.title}</h3>
              <p className="mt-2 text-sm leading-6 text-body-muted">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6">
        <article className="rounded-xl border border-strong bg-surface-secondary p-6">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-secondary">
            <UsersRound className="size-4" />
            Local credibility
          </div>
          <h2 className="mt-2 text-2xl font-semibold">Trusted by international travelers</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-body-muted">
            Our teams support guests from North America and Europe with bilingual
            guidance, dependable logistics, and consistently high review scores
            across nature, adventure, and cultural experiences.
          </p>
        </article>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-8 pt-12 sm:px-6">
        <CTASection
          title="Ready to plan your Costa Rica route?"
          description="Tell us your dates and travel style, and we will recommend the best-fit tours for your itinerary."
          primaryLabel="Contact local experts"
          primaryHref="/contact"
          secondaryLabel="Explore tours"
          secondaryHref="/tours"
        />
      </section>
    </PublicShell>
  );
}
