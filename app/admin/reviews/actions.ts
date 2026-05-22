"use server";

import { revalidatePath } from "next/cache";
import { ReviewStatus } from "@prisma/client";

import { requireAdminAccess } from "@/lib/auth-guards";
import { prisma } from "@/lib/prisma";
import { reviewModerationSchema } from "@/lib/validations/booking-review";

export type ReviewModerationActionState = {
  success: boolean;
  message?: string;
  error?: string;
  status?: ReviewStatus;
};

export async function moderateReviewAction(
  _prevState: ReviewModerationActionState,
  formData: FormData
): Promise<ReviewModerationActionState> {
  const session = await requireAdminAccess("/admin/reviews");

  const parsed = reviewModerationSchema.safeParse({
    reviewId: formData.get("reviewId"),
    status: formData.get("status"),
  });
  if (!parsed.success) {
    return {
      success: false,
      error: "We couldn't update this review. Please try again.",
    };
  }

  if (!Object.values(ReviewStatus).includes(parsed.data.status)) {
    return {
      success: false,
      error: "We couldn't update this review. Please try again.",
    };
  }

  try {
    await prisma.review.update({
      where: { id: parsed.data.reviewId },
      data: {
        status: parsed.data.status,
        moderatedAt: new Date(),
        moderatedById: session.user.id,
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/reviews");
    revalidatePath("/reviews");

    const successMessage: Record<ReviewStatus, string> = {
      PENDING: "Review moved back to pending.",
      APPROVED: "Review approved and now visible publicly.",
      REJECTED: "Review rejected.",
      HIDDEN: "Review hidden from the public website.",
    };

    return {
      success: true,
      status: parsed.data.status,
      message: successMessage[parsed.data.status],
    };
  } catch {
    return {
      success: false,
      error: "We couldn't update this review. Please try again.",
    };
  }
}
