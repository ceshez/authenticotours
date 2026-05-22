"use server";

import { revalidatePath } from "next/cache";
import { BookingStatus } from "@prisma/client";

import { requireAdminAccess } from "@/lib/auth-guards";
import { prisma } from "@/lib/prisma";
import { bookingStatusSchema } from "@/lib/validations/booking-review";

export async function updateBookingStatusAction(formData: FormData) {
  await requireAdminAccess("/admin/bookings");

  const parsed = bookingStatusSchema.safeParse({
    bookingId: formData.get("bookingId"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return;
  }

  if (!Object.values(BookingStatus).includes(parsed.data.status)) {
    return;
  }

  await prisma.booking.update({
    where: { id: parsed.data.bookingId },
    data: { status: parsed.data.status },
  });

  revalidatePath("/admin");
  revalidatePath("/admin/bookings");
}
