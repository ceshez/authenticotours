import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/states/empty-state";
import { requireAuth } from "@/lib/auth-guards";
import { prisma } from "@/lib/prisma";

export default async function AccountBookingsPage() {
  const session = await requireAuth("/account/bookings");

  const bookings = await prisma.booking.findMany({
    where: { userId: session.user.id },
    include: {
      tour: {
        select: {
          title: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const upcoming = bookings.filter((booking) =>
    ["PENDING", "CONFIRMED"].includes(booking.status)
  );
  const past = bookings.filter((booking) =>
    ["COMPLETED", "CANCELLED"].includes(booking.status)
  );

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">My bookings</h1>
        <p className="mt-1 text-sm text-body-muted">
          Review your submitted requests and their current status.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Upcoming</h2>
        {upcoming.length ? (
          <div className="grid gap-3">
            {upcoming.map((booking) => (
              <Card key={booking.id} className="border border-border bg-card">
                <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-4">
                  <div>
                    <p className="font-medium">{booking.tour.title}</p>
                    <p className="text-sm text-body-muted">
                      Preferred date:{" "}
                      {booking.preferredDate
                        ? booking.preferredDate.toLocaleDateString()
                        : "Not specified"}
                    </p>
                    <p className="text-sm text-body-muted">
                      Guests: {booking.guestCount}
                    </p>
                    <p className="text-xs text-body-muted">
                      Requested on {booking.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="outline">{booking.status}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No booking requests yet"
            description="You don't have any booking requests yet. Explore tours to plan your next experience."
            actionLabel="Explore tours"
            actionHref="/tours"
          />
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Past</h2>
        {past.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {past.map((booking) => (
              <Card key={booking.id} className="border border-border bg-card">
                <CardContent className="space-y-2 pt-4">
                  <p className="font-medium">{booking.tour.title}</p>
                  <p className="text-sm text-body-muted">
                    {booking.createdAt.toLocaleDateString()}
                  </p>
                  <Badge variant="outline">{booking.status}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No past bookings yet"
            description="Completed or canceled bookings will appear here."
          />
        )}
      </section>
    </section>
  );
}
