"use server";

import { revalidatePath } from "next/cache";
import { BookingStatus } from "@prisma/client";

import { requireAdminAccess } from "@/lib/auth-guards";
import { prisma } from "@/lib/prisma";
import { bookingStatusSchema } from "@/lib/validations/booking-review";

export type BookingStatusActionState = {
  success: boolean;
  message?: string;
  error?: string;
  status?: BookingStatus;
};

export async function updateBookingStatusAction(
  _prevState: BookingStatusActionState,
  formData: FormData
): Promise<BookingStatusActionState> {
  await requireAdminAccess("/admin/bookings");

  const parsed = bookingStatusSchema.safeParse({
    bookingId: formData.get("bookingId"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "We couldn't update the booking status. Please try again.",
    };
  }

  if (!Object.values(BookingStatus).includes(parsed.data.status)) {
    return {
      success: false,
      error: "We couldn't update the booking status. Please try again.",
    };
  }

  try {
    await prisma.booking.update({
      where: { id: parsed.data.bookingId },
      data: { status: parsed.data.status },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/bookings");

    const successMessage: Record<BookingStatus, string> = {
      PENDING: "Booking returned to pending.",
      CONFIRMED: "Booking confirmed successfully.",
      CANCELLED: "Booking cancelled.",
      COMPLETED: "Booking marked as completed.",
    };

    return {
      success: true,
      status: parsed.data.status,
      message: successMessage[parsed.data.status],
    };
  } catch {
    return {
      success: false,
      error: "We couldn't update the booking status. Please try again.",
    };
  }
}
