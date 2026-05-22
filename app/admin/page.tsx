import { DashboardCard } from "@/components/admin/dashboard-card";
import { EmptyState } from "@/components/states/empty-state";
import { Card, CardContent } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const [pendingBookings, confirmedBookings, pendingReviews, totalUsers, recentBookings] =
    await Promise.all([
      prisma.booking.count({ where: { status: "PENDING" } }),
      prisma.booking.count({ where: { status: "CONFIRMED" } }),
      prisma.review.count({ where: { status: "PENDING" } }),
      prisma.user.count(),
      prisma.booking.findMany({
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
            select: { title: true },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  const stats = [
    { label: "Pending bookings", value: String(pendingBookings), trend: "Needs follow-up" },
    { label: "Confirmed bookings", value: String(confirmedBookings), trend: "Approved requests" },
    { label: "Pending reviews", value: String(pendingReviews), trend: "Moderation queue" },
    { label: "Registered users", value: String(totalUsers), trend: "Total accounts" },
  ];

  return (
    <section className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <DashboardCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            trend={stat.trend}
          />
        ))}
      </div>

      <Card className="border border-border bg-card">
        <CardContent className="space-y-3 pt-4">
          <h2 className="text-xl font-semibold">Recent booking requests</h2>
          <div className="space-y-2">
            {recentBookings.length ? (
              recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-wrap items-center justify-between rounded-lg border border-border bg-background px-3 py-2"
                >
                  <p className="text-sm">
                    <span className="font-medium">{booking.tour.title}</span> ·{" "}
                    {booking.user?.name ??
                      `${booking.user?.firstName ?? ""} ${booking.user?.lastName ?? ""}`.trim() ??
                      booking.user?.email ??
                      "Guest"}
                  </p>
                  <p className="text-sm text-body-muted">{booking.status}</p>
                </div>
              ))
            ) : (
              <EmptyState
                title="No bookings yet"
                description="New booking requests will appear here."
              />
            )}
          </div>
        </CardContent>
      </Card>

      {!pendingBookings ? (
        <EmptyState
          title="No pending bookings"
          description="No booking requests are waiting for review right now."
        />
      ) : null}

      {!pendingReviews ? (
        <EmptyState
          title="No pending reviews"
          description="No reviews are waiting for approval."
        />
      ) : null}
    </section>
  );
}
