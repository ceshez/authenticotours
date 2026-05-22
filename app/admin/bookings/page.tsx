import { BookingStatus } from "@prisma/client";

import { updateBookingStatusAction } from "@/app/admin/bookings/actions";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { prisma } from "@/lib/prisma";

export default async function AdminBookingsPage() {
  const bookings = await prisma.booking.findMany({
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
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Manage bookings</h1>
          <p className="text-sm text-body-muted">
            Review customer requests and update booking statuses.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-3">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Tour</TableHead>
              <TableHead>Preferred date</TableHead>
              <TableHead>Guests</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>
                  {booking.user?.name ??
                    `${booking.user?.firstName ?? ""} ${booking.user?.lastName ?? ""}`.trim() ??
                    "Traveler"}
                </TableCell>
                <TableCell>{booking.user?.email ?? "No email"}</TableCell>
                <TableCell className="font-medium">{booking.tour.title}</TableCell>
                <TableCell>
                  {booking.preferredDate
                    ? booking.preferredDate.toLocaleDateString()
                    : "Not specified"}
                </TableCell>
                <TableCell>{booking.guestCount}</TableCell>
                <TableCell>{booking.phone ?? "Not provided"}</TableCell>
                <TableCell>
                  <form action={updateBookingStatusAction} className="flex items-center gap-2">
                    <input type="hidden" name="bookingId" value={booking.id} />
                    <select
                      name="status"
                      defaultValue={booking.status}
                      className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                    >
                      {Object.values(BookingStatus).map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="rounded-md border border-border px-2 py-1 text-xs"
                    >
                      Save
                    </button>
                  </form>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{booking.createdAt.toLocaleDateString()}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
