"use server";

import { redirect } from "next/navigation";

import { startPendingRegistration } from "@/lib/registration";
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

  const result = await startPendingRegistration(parsed.data);
  if (!result.ok) {
    if (result.reason === "EMAIL_ALREADY_REGISTERED") {
      return {
        formError: "This email is already registered. Please sign in instead.",
      };
    }

    if (result.reason === "RESEND_COOLDOWN") {
      const retryIn = result.retryAfterMs ? Math.ceil(result.retryAfterMs / 1000) : 60;
      return {
        formError: `Please wait ${retryIn} seconds before requesting another code.`,
      };
    }

    return {
      formError:
        "We could not send the verification code right now. Please try again in a moment.",
    };
  }

  redirect(`/auth/verify-email?email=${encodeURIComponent(parsed.data.email)}`);
}
