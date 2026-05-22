import { Filter, Star } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { CTASection } from "@/components/public/cta-section";
import { ReviewCard } from "@/components/public/review-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

export default async function ReviewsPage() {
  const approvedReviews = await prisma.review.findMany({
    where: { status: "APPROVED" },
    include: {
      tour: {
        select: {
          slug: true,
          title: true,
        },
      },
      user: {
        select: {
          name: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const ratingAverage =
    approvedReviews.length > 0
      ? approvedReviews.reduce((sum, review) => sum + review.rating, 0) / approvedReviews.length
      : 0;

  const reviewCards = approvedReviews.map((review) => ({
    id: review.id,
    tourSlug: review.tour.slug,
    rating: review.rating,
    text: review.comment,
    reviewer:
      review.user?.name ??
      `${review.user?.firstName ?? ""} ${review.user?.lastName ?? ""}`.trim() ??
      review.user?.email ??
      "Authenticotours guest",
    tripType: review.tour.title,
    date: review.createdAt.toLocaleDateString(),
  }));

  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl space-y-4 px-4 py-12 sm:px-6">
        <p className="text-sm uppercase tracking-[0.14em] text-secondary">Reviews</p>
        <h1 className="text-4xl font-semibold">Traveler feedback you can trust</h1>
        <p className="max-w-3xl text-sm leading-7 text-body-muted">
          Guest stories from families, couples, and groups who explored Costa Rica
          with Authenticotours.
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto]">
        <article className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-body-muted">
            Rating summary
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <p className="text-4xl font-semibold text-primary">
              {approvedReviews.length ? ratingAverage.toFixed(1) : "0.0"}
            </p>
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1 text-sm text-body-muted">
                <Star className="size-4 fill-amber-400 text-amber-500" />
                Based on {approvedReviews.length} approved experiences
              </p>
              <p className="text-sm text-body-muted">
                Only approved reviews are displayed publicly.
              </p>
            </div>
          </div>
        </article>
        <article className="rounded-xl border border-border bg-card p-5">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium">
            <Filter className="size-4 text-secondary" />
            Visibility
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge className="bg-primary text-primary-foreground">Approved only</Badge>
            <Badge variant="outline">Moderated</Badge>
          </div>
          <Button className="mt-4 w-full" variant="outline" size="sm">
            Browse tours
          </Button>
        </article>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {reviewCards.length ? (
            reviewCards.map((review) => <ReviewCard key={review.id} review={review} />)
          ) : (
            <p className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-body-muted">
              No approved reviews yet.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-8 pt-12 sm:px-6">
        <CTASection
          title="Ready to book with confidence?"
          description="Browse our top-rated experiences or contact us for a recommendation based on your travel style."
          primaryLabel="Explore tours"
          primaryHref="/tours"
          secondaryLabel="Contact team"
          secondaryHref="/contact"
        />
      </section>
    </PublicShell>
  );
}
