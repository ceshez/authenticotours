"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { canSubmitCustomerActions } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import {
  bookingCreateSchema,
  reviewCreateSchema,
} from "@/lib/validations/booking-review";

export type TourInteractionState = {
  error?: string;
  success?: string;
};

export async function submitBookingAction(
  _prevState: TourInteractionState,
  formData: FormData
): Promise<TourInteractionState> {
  const session = await auth();
  const slugValue = String(formData.get("tourSlug") ?? "");
  if (!session?.user) {
    redirect(`/auth/login?callbackUrl=${encodeURIComponent(`/tours/${slugValue}`)}`);
  }
  const user = session.user;

  if (!canSubmitCustomerActions(session)) {
    redirect("/auth/complete-email");
  }

  const parsed = bookingCreateSchema.safeParse({
    tourSlug: slugValue,
    preferredDate: formData.get("preferredDate"),
    guestCount: formData.get("guestCount"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
    return { error: firstError ?? "Please review the booking form and try again." };
  }

  const tour = await prisma.tour.findUnique({
    where: { slug: parsed.data.tourSlug },
    select: { id: true },
  });
  if (!tour) {
    return { error: "This tour could not be found." };
  }

  try {
    await prisma.booking.create({
      data: {
        userId: user.id,
        tourId: tour.id,
        preferredDate: new Date(parsed.data.preferredDate),
        guestCount: parsed.data.guestCount,
        phone: parsed.data.phone,
        message: parsed.data.message,
        status: "PENDING",
      },
    });

    revalidatePath(`/tours/${parsed.data.tourSlug}`);
    revalidatePath("/account/bookings");
    revalidatePath("/admin");
    revalidatePath("/admin/bookings");

    return {
      success: "Your booking request has been sent.",
    };
  } catch {
    return {
      error: "We couldn't send your booking request. Please try again.",
    };
  }
}

export async function submitReviewAction(
  _prevState: TourInteractionState,
  formData: FormData
): Promise<TourInteractionState> {
  const session = await auth();
  const slugValue = String(formData.get("tourSlug") ?? "");
  if (!session?.user) {
    redirect(`/auth/login?callbackUrl=${encodeURIComponent(`/tours/${slugValue}`)}`);
  }
  const user = session.user;

  if (!canSubmitCustomerActions(session)) {
    redirect("/auth/complete-email");
  }

  const parsed = reviewCreateSchema.safeParse({
    tourSlug: slugValue,
    rating: formData.get("rating"),
    comment: formData.get("comment"),
  });

  if (!parsed.success) {
    const firstError = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
    return { error: firstError ?? "Please review your rating and comment." };
  }

  const tour = await prisma.tour.findUnique({
    where: { slug: parsed.data.tourSlug },
    select: { id: true },
  });
  if (!tour) {
    return { error: "This tour could not be found." };
  }

  try {
    await prisma.review.create({
      data: {
        userId: user.id,
        tourId: tour.id,
        rating: parsed.data.rating,
        comment: parsed.data.comment,
        status: "PENDING",
      },
    });

    revalidatePath(`/tours/${parsed.data.tourSlug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/reviews");

    return {
      success: "Your review was submitted for approval.",
    };
  } catch {
    return {
      error: "We couldn't submit your review. Please try again.",
    };
  }
}
