"use server";

import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import {
  resendRegistrationCode,
  startOAuthEmailVerification,
  verifyPendingCode,
} from "@/lib/registration";
import {
  resendCodeSchema,
  verifyEmailCodeSchema,
  completeOAuthEmailSchema,
} from "@/lib/validations/auth";

export type VerifyEmailState = {
  error?: string;
  success?: string;
};

export async function verifyCodeAction(
  _prevState: VerifyEmailState,
  formData: FormData
): Promise<VerifyEmailState> {
  const parsed = verifyEmailCodeSchema.safeParse({
    email: formData.get("email"),
    code: formData.get("code"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.flatten().fieldErrors.code?.[0] ?? "Invalid code.",
    };
  }

  const session = await auth();
  const oauthUserId =
    session?.user?.requiresEmailVerification === true ? session.user.id : undefined;

  const result = await verifyPendingCode({
    email: parsed.data.email,
    code: parsed.data.code,
    existingOAuthUserId: oauthUserId,
  });

  if (!result.ok) {
    switch (result.reason) {
      case "NOT_FOUND":
        return {
          error:
            "We could not find a pending verification for this email. Please request a new code.",
        };
      case "INVALID_CODE":
        return { error: "That code is not valid. Please try again." };
      case "EXPIRED":
        return { error: "This code has expired. Please request a new one." };
      case "TOO_MANY_ATTEMPTS":
        return {
          error:
            "Too many failed attempts. Please request a new code and try again.",
        };
      case "EMAIL_ALREADY_REGISTERED":
        return {
          error: "This email is already linked to another account.",
        };
    }
  }

  if (oauthUserId) {
    redirect("/account?emailVerified=1");
  }

  redirect(`/auth/login?verified=1&email=${encodeURIComponent(parsed.data.email)}`);
}

export async function resendCodeAction(
  _prevState: VerifyEmailState,
  formData: FormData
): Promise<VerifyEmailState> {
  const parsed = resendCodeSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return { error: "Please provide a valid email." };
  }

  const result = await resendRegistrationCode(parsed.data.email);
  if (!result.ok) {
    if (result.reason === "RESEND_COOLDOWN") {
      const retryIn = result.retryAfterMs ? Math.ceil(result.retryAfterMs / 1000) : 60;
      return { error: `Please wait ${retryIn} seconds before requesting another code.` };
    }

    if (result.reason === "NOT_FOUND") {
      return {
        error: "No pending verification was found for this email.",
      };
    }

    return {
      error: "We could not resend the code right now. Please try again shortly.",
    };
  }

  return {
    success: "A new verification code was sent.",
  };
}

export async function sendOAuthEmailCodeAction(
  _prevState: VerifyEmailState,
  formData: FormData
): Promise<VerifyEmailState> {
  const session = await auth();
  if (!session?.user) {
    return {
      error: "Please sign in before completing email verification.",
    };
  }

  const parsed = completeOAuthEmailSchema.safeParse({
    email: formData.get("email"),
  });
  if (!parsed.success) {
    return { error: "Please provide a valid email address." };
  }

  const result = await startOAuthEmailVerification({
    userId: session.user.id,
    firstName: session.user.firstName ?? "Traveler",
    lastName: session.user.lastName ?? "Guest",
    email: parsed.data.email,
  });

  if (!result.ok) {
    if (result.reason === "EMAIL_ALREADY_REGISTERED") {
      return { error: "This email is already registered to another account." };
    }
    if (result.reason === "RESEND_COOLDOWN") {
      const retryIn = result.retryAfterMs ? Math.ceil(result.retryAfterMs / 1000) : 60;
      return { error: `Please wait ${retryIn} seconds before requesting another code.` };
    }
    return {
      error: "We could not send the verification code right now. Please try again.",
    };
  }

  return {
    success: "Verification code sent. Enter it below to confirm your email.",
  };
}
