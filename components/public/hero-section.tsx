import Link from "next/link";

import { Button } from "@/components/ui/button";

type HeroSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  primaryAction: { href: string; label: string };
  secondaryAction?: { href: string; label: string };
  stats?: Array<{ label: string; value: string }>;
};

export function HeroSection({
  eyebrow,
  title,
  description,
  image,
  primaryAction,
  secondaryAction,
  stats = [],
}: HeroSectionProps) {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
      <div className="space-y-6">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-secondary">
          {eyebrow}
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-xl text-base leading-7 text-body-muted">{description}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href={primaryAction.href}>{primaryAction.label}</Link>
          </Button>
          {secondaryAction ? (
            <Button asChild size="lg" variant="outline">
              <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
            </Button>
          ) : null}
        </div>
        {stats.length ? (
          <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border bg-card px-4 py-3"
              >
                <p className="text-xl font-semibold text-primary">{stat.value}</p>
                <p className="text-xs uppercase tracking-wide text-body-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      <div className="relative min-h-72 overflow-hidden rounded-xl border border-strong">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-foreground/50 via-foreground/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/35 bg-white/12 p-4 text-white backdrop-blur-sm">
          <p className="text-sm font-medium">Trusted local guidance in Costa Rica</p>
          <p className="mt-1 text-xs text-white/90">
            Clear details, warm service, and experiences built around your pace.
          </p>
        </div>
      </div>
    </section>
  );
}
