import { ReviewStatus } from "@prisma/client";

import { ReviewModerationActions } from "@/app/admin/reviews/review-moderation-actions";
import { EmptyState } from "@/components/states/empty-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

export default async function AdminReviewsPage() {
  const reviews = await prisma.review.findMany({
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
          title: true,
        },
      },
    },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });

  const pendingReviewsCount = reviews.filter(
    (review) => review.status === ReviewStatus.PENDING
  ).length;

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-3xl font-semibold">Moderate reviews</h1>
        <p className="text-sm text-body-muted">
          Pending reviews appear first. Only approved reviews are public.
        </p>
      </div>

      {!pendingReviewsCount ? (
        <EmptyState
          title="No pending reviews"
          description="No reviews are waiting for approval."
        />
      ) : null}

      {reviews.length ? (
        <div className="grid gap-3">
          {reviews.map((review) => (
            <Card key={review.id} className="border border-border bg-card">
              <CardContent className="space-y-3 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">
                      {review.user?.name ??
                        `${review.user?.firstName ?? ""} ${review.user?.lastName ?? ""}`.trim() ??
                        "Traveler"}
                    </p>
                    <p className="text-xs text-body-muted">{review.user?.email ?? "No email"}</p>
                  </div>
                  <Badge variant="outline">{review.rating}/5</Badge>
                </div>
                <p className="text-xs text-body-muted">
                  Tour: {review.tour.title} - Submitted {review.createdAt.toLocaleDateString()}
                </p>
                <p className="text-sm text-body-muted">{review.comment}</p>
                <ReviewModerationActions reviewId={review.id} status={review.status} />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No reviews yet"
          description="No guest reviews have been submitted yet."
        />
      )}
    </section>
  );
}
