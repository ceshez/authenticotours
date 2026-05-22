"use server";

import { redirect } from "next/navigation";
import { Role } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/security";
import { registerSchema } from "@/lib/validations/auth";

export type RegisterActionState = {
  formError?: string;
  fieldErrors?: Partial<Record<"firstName" | "lastName" | "email" | "password" | "confirmPassword", string>>;
};

export async function registerAction(
  _prevState: RegisterActionState,
  formData: FormData
): Promise<RegisterActionState> {
  const parsed = registerSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      fieldErrors: {
        firstName: fieldErrors.firstName?.[0],
        lastName: fieldErrors.lastName?.[0],
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
        confirmPassword: fieldErrors.confirmPassword?.[0],
      },
    };
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: parsed.data.email },
    select: { id: true },
  });
  if (existingUser) {
    return {
      formError: "An account with this email already exists.",
    };
  }

  try {
    const passwordHash = await hashPassword(parsed.data.password);

    await prisma.user.create({
      data: {
        email: parsed.data.email,
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        name: `${parsed.data.firstName} ${parsed.data.lastName}`.trim(),
        passwordHash,
        role: Role.USER,
        emailVerified: new Date(),
        requiresEmailVerification: false,
      },
    });
  } catch {
    return {
      formError: "We couldn't create your account. Please try again.",
    };
  }

  redirect(
    `/auth/login?registered=1&email=${encodeURIComponent(parsed.data.email)}`
  );
}
