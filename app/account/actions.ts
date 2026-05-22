"use server";

import { revalidatePath } from "next/cache";

import { requireAuth } from "@/lib/auth-guards";
import { prisma } from "@/lib/prisma";
import { profileUpdateSchema } from "@/lib/validations/auth";

export type ProfileActionState = {
  error?: string;
  success?: string;
  fieldErrors?: Partial<Record<"firstName" | "lastName" | "phone", string>>;
};

export async function updateProfileAction(
  _prevState: ProfileActionState,
  formData: FormData
): Promise<ProfileActionState> {
  const session = await requireAuth("/account");

  const parsed = profileUpdateSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    phone: formData.get("phone"),
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      error: "Please review your profile fields and try again.",
      fieldErrors: {
        firstName: fieldErrors.firstName?.[0],
        lastName: fieldErrors.lastName?.[0],
        phone: fieldErrors.phone?.[0],
      },
    };
  }

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        name: `${parsed.data.firstName} ${parsed.data.lastName}`,
        phone: parsed.data.phone,
      },
    });

    revalidatePath("/account");

    return { success: "Profile updated successfully." };
  } catch {
    return { error: "We couldn't update your profile. Please try again." };
  }
}
