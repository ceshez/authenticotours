"use server";

import { revalidatePath } from "next/cache";
import { ReviewStatus } from "@prisma/client";

import { requireAdminAccess } from "@/lib/auth-guards";
import { prisma } from "@/lib/prisma";
import { reviewModerationSchema } from "@/lib/validations/booking-review";

export async function moderateReviewAction(formData: FormData) {
  const session = await requireAdminAccess("/admin/reviews");

  const parsed = reviewModerationSchema.safeParse({
    reviewId: formData.get("reviewId"),
    status: formData.get("status"),
  });
  if (!parsed.success) {
    return;
  }

  if (!Object.values(ReviewStatus).includes(parsed.data.status)) {
    return;
  }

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
}
