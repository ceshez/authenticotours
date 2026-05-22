import { moderateReviewAction } from "@/app/admin/reviews/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-3xl font-semibold">Moderate reviews</h1>
        <p className="text-sm text-body-muted">
          Pending reviews appear first. Only approved reviews are public.
        </p>
      </div>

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
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{review.status}</Badge>
                  <Badge variant="outline">{review.rating}/5</Badge>
                </div>
              </div>
              <p className="text-xs text-body-muted">
                Tour: {review.tour.title} · Submitted {review.createdAt.toLocaleDateString()}
              </p>
              <p className="text-sm text-body-muted">{review.comment}</p>
              <div className="flex flex-wrap gap-2">
                <ModerationButton reviewId={review.id} status="APPROVED" label="Approve" />
                <ModerationButton reviewId={review.id} status="REJECTED" label="Reject" />
                <ModerationButton reviewId={review.id} status="HIDDEN" label="Hide" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ModerationButton({
  reviewId,
  status,
  label,
}: {
  reviewId: string;
  status: "APPROVED" | "REJECTED" | "HIDDEN";
  label: string;
}) {
  return (
    <form action={moderateReviewAction}>
      <input type="hidden" name="reviewId" value={reviewId} />
      <input type="hidden" name="status" value={status} />
      <Button size="sm" variant="outline">
        {label}
      </Button>
    </form>
  );
}
