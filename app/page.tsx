import Link from "next/link";
import { CheckCircle2, MessageCircle, ShieldCheck, Star, Trees } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { CTASection } from "@/components/public/cta-section";
import { HeroSection } from "@/components/public/hero-section";
import { ReviewCard } from "@/components/public/review-card";
import { TourGrid } from "@/components/public/tour-grid";
import { TourFilters } from "@/components/public/tour-filters";
import { Button } from "@/components/ui/button";
import { categories, tours } from "@/lib/mock-data";
import { prisma } from "@/lib/prisma";

const reasons = [
  {
    title: "Local expert planning",
    description:
      "Trips guided by Costa Rican specialists who know seasonality, route timing, and real local partners.",
    icon: Trees,
  },
  {
    title: "Clear and transparent details",
    description:
      "We clearly explain what is included, what to bring, and how each day flows before you book.",
    icon: ShieldCheck,
  },
  {
    title: "Trusted by real travelers",
    description:
      "Consistent 4.8+ ratings and warm feedback from families, couples, and small groups.",
    icon: Star,
  },
];

export default async function HomePage() {
  const featuredTours = tours.slice(0, 3);
  const approvedReviews = await prisma.review.findMany({
    where: { status: "APPROVED" },
    include: {
      user: {
        select: {
          name: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      tour: {
        select: {
          slug: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  const featuredReviews = approvedReviews.map((review) => ({
    id: review.id,
    tourSlug: review.tour.slug,
    rating: review.rating,
    text: review.comment,
    reviewer:
      review.user?.name ??
      `${review.user?.firstName ?? ""} ${review.user?.lastName ?? ""}`.trim() ??
      review.user?.email ??
      "Authenticotours guest",
    tripType: "Verified traveler",
    date: review.createdAt.toLocaleDateString(),
  }));

  return (
    <PublicShell>
      <HeroSection
        eyebrow="Trusted Costa Rica Tours"
        title="Discover Costa Rica with local guides you can trust"
        description="Authenticotours combines premium tour clarity with authentic local hospitality, helping you plan safely, confidently, and without stress."
        image="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1400&q=80"
        primaryAction={{ href: "/tours", label: "Explore tours" }}
        secondaryAction={{ href: "/contact", label: "Ask a local expert" }}
        stats={[
          { value: "4.8/5", label: "average rating" },
          { value: "680+", label: "verified reviews" },
          { value: "30 min", label: "typical response" },
        ]}
      />

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <TourFilters categories={categories} />
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-5 px-4 pt-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm uppercase tracking-[0.14em] text-secondary">
              Featured Tours
            </p>
            <h2 className="text-3xl font-semibold">Handpicked experiences</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/tours">View all tours</Link>
          </Button>
        </div>
        <TourGrid tours={featuredTours} />
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-5 px-4 pt-12 sm:px-6">
        <div className="space-y-1">
          <p className="text-sm uppercase tracking-[0.14em] text-secondary">
            Experience Categories
          </p>
          <h2 className="text-3xl font-semibold">Start where your style fits</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <article
              key={category.id}
              className="rounded-xl border border-border bg-card px-4 py-4"
            >
              <p className="text-sm font-semibold">{category.name}</p>
              <p className="mt-2 text-sm leading-6 text-body-muted">
                {category.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 pt-12 sm:px-6 lg:grid-cols-3">
        {reasons.map((reason) => (
          <article
            key={reason.title}
            className="rounded-xl border border-border bg-card px-5 py-5"
          >
            <reason.icon className="size-5 text-primary" />
            <h3 className="mt-3 text-lg font-semibold">{reason.title}</h3>
            <p className="mt-2 text-sm leading-6 text-body-muted">
              {reason.description}
            </p>
          </article>
        ))}
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-5 px-4 pt-12 sm:px-6">
        <div className="space-y-1">
          <p className="text-sm uppercase tracking-[0.14em] text-secondary">
            Guest Reviews
          </p>
          <h2 className="text-3xl font-semibold">Real traveler confidence</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {featuredReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 pt-12 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.14em] text-secondary">About us</p>
          <h2 className="text-3xl font-semibold">Costa Rica local roots, premium care</h2>
          <p className="text-sm leading-7 text-body-muted">
            We are a local team based in Costa Rica, focused on curated experiences,
            clear communication, and practical support from planning to your final day.
          </p>
          <ul className="space-y-2 text-sm text-body-muted">
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 text-primary" />
              Clear confirmations and expectations before every tour.
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 text-primary" />
              Flexible private options for families, couples, and groups.
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 text-primary" />
              Local recommendations beyond the itinerary.
            </li>
          </ul>
        </div>
        <div
          className="min-h-72 rounded-xl border border-strong bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1300&q=80)",
          }}
        />
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6">
        <CTASection
          title="Plan with a local team that answers fast"
          description="Share your dates and interests, and we will help you build a realistic route with the right tour pace."
          primaryLabel="Send WhatsApp inquiry"
          primaryHref="/contact"
          secondaryLabel="See all reviews"
          secondaryHref="/reviews"
        />
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-8 pt-12 sm:px-6">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Quick contact</p>
              <p className="text-sm text-body-muted">
                Prefer direct support? Our local team is available daily.
              </p>
            </div>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/contact" className="inline-flex items-center gap-1.5">
                <MessageCircle className="size-4" />
                Contact Authenticotours
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
