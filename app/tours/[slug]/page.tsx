import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock3, Compass, MapPin, ShieldCheck, Star, Users } from "lucide-react";

import { BookingRequestForm } from "@/app/tours/[slug]/booking-request-form";
import { ReviewSubmissionForm } from "@/app/tours/[slug]/review-submission-form";
import { PublicShell } from "@/components/layout/public-shell";
import { ReviewCard } from "@/components/public/review-card";
import { TourGrid } from "@/components/public/tour-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { tours } from "@/lib/mock-data";
import { canSubmitCustomerActions } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = tours.find((item) => item.slug === slug);

  if (!tour) {
    notFound();
  }

  const session = await auth();
  const canSubmit = canSubmitCustomerActions(session);

  const [dbTour, approvedReviews] = await Promise.all([
    prisma.tour.findUnique({
      where: { slug: tour.slug },
      select: {
        id: true,
        slug: true,
        title: true,
      },
    }),
    prisma.review.findMany({
      where: {
        tour: { slug: tour.slug },
        status: "APPROVED",
      },
      include: {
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
    }),
  ]);

  if (!dbTour) {
    notFound();
  }

  const relatedTours = tours
    .filter((item) => item.slug !== tour.slug && item.category === tour.category)
    .slice(0, 3);

  const ratingAverage =
    approvedReviews.length > 0
      ? approvedReviews.reduce((sum, review) => sum + review.rating, 0) / approvedReviews.length
      : 0;

  const reviewCards = approvedReviews.map((review) => ({
    id: review.id,
    rating: review.rating,
    text: review.comment,
    reviewer:
      review.user?.name ??
      `${review.user?.firstName ?? ""} ${review.user?.lastName ?? ""}`.trim() ??
      review.user?.email ??
      "Authenticotours guest",
    tripType: "Verified traveler",
    date: review.createdAt.toLocaleDateString(),
    tourSlug: tour.slug,
  }));

  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl space-y-4 px-4 py-10 sm:px-6">
        <nav className="text-sm text-body-muted">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/tours" className="hover:text-foreground">
            Tours
          </Link>{" "}
          / <span className="text-foreground">{tour.title}</span>
        </nav>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-secondary text-secondary-foreground">{tour.category}</Badge>
            {tour.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl font-semibold">{tour.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-body-muted">
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-secondary" />
              {tour.location}
            </p>
            <p className="inline-flex items-center gap-1.5">
              <Star className="size-4 fill-amber-400 text-amber-500" />
              {approvedReviews.length > 0 ? ratingAverage.toFixed(1) : "New"} (
              {approvedReviews.length} approved reviews)
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <div
              className="min-h-72 rounded-xl border border-strong bg-cover bg-center sm:col-span-2"
              style={{ backgroundImage: `url(${tour.image})` }}
            />
            <div className="grid gap-3">
              {tour.gallery.map((image, index) => (
                <div
                  key={`${tour.id}-gallery-${index}`}
                  className="min-h-32 rounded-xl border border-border bg-cover bg-center"
                  style={{ backgroundImage: `url(${image})` }}
                />
              ))}
            </div>
          </div>

          <div className="grid gap-3 rounded-xl border border-border bg-card p-5 sm:grid-cols-2">
            <p className="inline-flex items-center gap-2 text-sm text-body-muted">
              <Clock3 className="size-4 text-secondary" />
              Duration: {tour.duration}
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-body-muted">
              <Compass className="size-4 text-secondary" />
              Difficulty: {tour.difficulty}
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-body-muted">
              <Users className="size-4 text-secondary" />
              Group size: {tour.groupSize}
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-body-muted">
              <TagIcon />
              Price from ${tour.priceFrom}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-semibold">What to expect</h2>
            <p className="text-sm leading-7 text-body-muted">{tour.shortDescription}</p>
          </div>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Itinerary</h2>
            <ol className="space-y-2">
              {tour.itinerary.map((item, index) => (
                <li
                  key={item}
                  className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-body-muted"
                >
                  <span className="mr-2 font-semibold text-primary">{index + 1}.</span>
                  {item}
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <Card className="border border-border bg-card">
              <CardContent className="space-y-3 pt-4">
                <h3 className="text-lg font-semibold">Includes</h3>
                <ul className="space-y-2 text-sm text-body-muted">
                  {tour.includes.map((item) => (
                    <li key={item} className="inline-flex items-center gap-2">
                      <ShieldCheck className="size-4 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border border-border bg-card">
              <CardContent className="space-y-3 pt-4">
                <h3 className="text-lg font-semibold">Not included</h3>
                <ul className="space-y-2 text-sm text-body-muted">
                  {tour.notIncluded.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Recommendations</h2>
            <ul className="space-y-2 rounded-xl border border-border bg-card p-4 text-sm text-body-muted">
              {tour.recommendations.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Guest reviews</h2>
            {reviewCards.length ? (
              <div className="grid gap-4 lg:grid-cols-2">
                {reviewCards.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-body-muted">
                No approved reviews yet for this tour.
              </p>
            )}
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Submit your review</h2>
            <ReviewSubmissionForm
              tourSlug={dbTour.slug}
              isAuthenticated={Boolean(session?.user)}
              canSubmit={canSubmit}
            />
          </section>
        </div>

        <aside className="hidden lg:block">
          <BookingCard
            tourTitle={tour.title}
            priceFrom={tour.priceFrom}
            tourSlug={dbTour.slug}
            isAuthenticated={Boolean(session?.user)}
            canSubmit={canSubmit}
          />
        </aside>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pt-5 sm:px-6 lg:hidden">
        <BookingCard
          tourTitle={tour.title}
          priceFrom={tour.priceFrom}
          tourSlug={dbTour.slug}
          isAuthenticated={Boolean(session?.user)}
          canSubmit={canSubmit}
        />
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-4 px-4 pb-8 pt-12 sm:px-6">
        <h2 className="text-2xl font-semibold">Related tours</h2>
        <TourGrid tours={relatedTours} />
      </section>
    </PublicShell>
  );
}

function TagIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 text-accent"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 12L12 20L4 12V4H12L20 12Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function BookingCard({
  tourTitle,
  priceFrom,
  tourSlug,
  isAuthenticated,
  canSubmit,
}: {
  tourTitle: string;
  priceFrom: number;
  tourSlug: string;
  isAuthenticated: boolean;
  canSubmit: boolean;
}) {
  return (
    <Card className="sticky top-20 border border-strong bg-card py-0">
      <CardContent className="space-y-4 px-4 py-4">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-body-muted">From</p>
          <p className="text-3xl font-semibold text-primary">${priceFrom}</p>
          <p className="text-sm text-body-muted">per person</p>
        </div>

        <BookingRequestForm
          tourSlug={tourSlug}
          isAuthenticated={isAuthenticated}
          canSubmit={canSubmit}
        />

        {!isAuthenticated ? (
          <Button asChild variant="outline" className="w-full">
            <Link href={`/auth/login?callbackUrl=${encodeURIComponent(`/tours/${tourSlug}`)}`}>
              Login to reserve
            </Link>
          </Button>
        ) : null}

        {!canSubmit && isAuthenticated ? (
          <Button asChild variant="outline" className="w-full">
            <Link href="/auth/complete-email">Verify email</Link>
          </Button>
        ) : null}

        <Button variant="outline" className="w-full">
          Contact on WhatsApp
        </Button>
        <p className="text-xs leading-5 text-body-muted">
          Booking requests for <strong>{tourTitle}</strong> are reviewed by our team
          before confirmation.
        </p>
      </CardContent>
    </Card>
  );
}
