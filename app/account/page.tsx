import { CalendarDays, Mail, Phone } from "lucide-react";

import { ProfileForm } from "@/app/account/profile-form";
import { EmptyState } from "@/components/states/empty-state";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { requireAuth } from "@/lib/auth-guards";
import { prisma } from "@/lib/prisma";

export default async function AccountPage() {
  const session = await requireAuth("/account");

  const [user, upcomingBookingsCount, favoritesCount, latestBooking] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        image: true,
        name: true,
        role: true,
        createdAt: true,
        requiresEmailVerification: true,
        accounts: {
          select: {
            provider: true,
          },
        },
      },
    }),
    prisma.booking.count({
      where: {
        userId: session.user.id,
        status: {
          in: ["PENDING", "CONFIRMED"],
        },
      },
    }),
    prisma.favorite.count({
      where: { userId: session.user.id },
    }),
    prisma.booking.findFirst({
      where: { userId: session.user.id },
      include: {
        tour: {
          select: { title: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  if (!user) {
    return (
      <EmptyState
        title="Account not found"
        description="We could not load your account. Please sign in again."
      />
    );
  }

  const displayName =
    user.name ??
    `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() ??
    "Traveler";

  return (
    <section className="space-y-6">
      <Card className="border border-border bg-card">
        <CardContent className="grid gap-5 pt-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="space-y-2">
            <Avatar size="lg">
              {user.image ? <AvatarImage src={user.image} alt={displayName} /> : null}
              <AvatarFallback>{displayName.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <h1 className="text-3xl font-semibold">Welcome, {displayName}</h1>
            <p className="text-sm text-body-muted">
              Manage your profile details, bookings, and account preferences.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-body-muted">
              <p className="inline-flex items-center gap-1.5">
                <Mail className="size-4 text-secondary" />
                {user.email ?? "Email not set"}
              </p>
              <p className="inline-flex items-center gap-1.5">
                <Phone className="size-4 text-secondary" />
                {user.phone ?? "No contact number yet"}
              </p>
              <p className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4 text-secondary" />
                Member since {user.createdAt.toLocaleDateString()}
              </p>
            </div>
            <p className="text-sm text-body-muted">
              Sign-in method:{" "}
              {user.accounts.length
                ? user.accounts.map((account) => account.provider).join(", ")
                : "Email and password"}
            </p>
            {user.requiresEmailVerification ? (
              <p className="rounded-md border border-[#b78743] bg-[#b78743]/10 px-3 py-2 text-sm text-[#8b642d]">
                Please verify your email before submitting bookings or reviews.
              </p>
            ) : null}
            {process.env.NODE_ENV !== "production" ? (
              <Badge variant="outline" className="text-xs">
                Role: {user.role}
              </Badge>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <article className="rounded-lg border border-border bg-surface-secondary px-3 py-2">
              <p className="text-xl font-semibold text-primary">{upcomingBookingsCount}</p>
              <p className="text-xs text-body-muted">active bookings</p>
            </article>
            <article className="rounded-lg border border-border bg-surface-secondary px-3 py-2">
              <p className="text-xl font-semibold text-primary">{favoritesCount}</p>
              <p className="text-xs text-body-muted">favorites saved</p>
            </article>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border bg-card">
        <CardContent className="space-y-4 pt-5">
          <h2 className="text-xl font-semibold">Profile details</h2>
          <ProfileForm
            firstName={user.firstName ?? ""}
            lastName={user.lastName ?? ""}
            phone={user.phone}
          />
        </CardContent>
      </Card>

      {latestBooking ? (
        <Card className="border border-border bg-card">
          <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <div className="space-y-1">
              <p className="font-medium">{latestBooking.tour.title}</p>
              <p className="text-sm text-body-muted">
                Preferred date:{" "}
                {latestBooking.preferredDate
                  ? latestBooking.preferredDate.toLocaleDateString()
                  : "Not specified"}
              </p>
            </div>
            <Badge variant="outline">{latestBooking.status}</Badge>
          </CardContent>
        </Card>
      ) : (
        <EmptyState
          title="No bookings yet"
          description="When you request your first tour, it will appear here."
        />
      )}
    </section>
  );
}
