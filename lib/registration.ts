import { randomUUID, timingSafeEqual } from "crypto";

import { prisma } from "@/lib/prisma";
import {
  VERIFICATION_CODE_TTL_MS,
  VERIFICATION_MAX_ATTEMPTS,
  VERIFICATION_RESEND_COOLDOWN_MS,
  generateVerificationCode,
  hashPassword,
  hashVerificationCode,
  verificationCodeExpiresAt,
} from "@/lib/security";
import { sendVerificationCodeEmail } from "@/lib/email";

type RegistrationPayload = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

type SendCodeResult =
  | { ok: true }
  | {
      ok: false;
      reason:
        | "EMAIL_ALREADY_REGISTERED"
        | "RESEND_COOLDOWN"
        | "EMAIL_SERVICE_UNAVAILABLE";
      retryAfterMs?: number;
    };

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function hashesMatch(storedHash: string, plainCode: string) {
  const candidateHash = hashVerificationCode(plainCode);
  const storedBuffer = Buffer.from(storedHash);
  const candidateBuffer = Buffer.from(candidateHash);

  if (storedBuffer.length !== candidateBuffer.length) {
    return false;
  }

  return timingSafeEqual(storedBuffer, candidateBuffer);
}

export async function startPendingRegistration(
  payload: RegistrationPayload
): Promise<SendCodeResult> {
  const email = normalizeEmail(payload.email);
  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (existingUser) {
    return { ok: false, reason: "EMAIL_ALREADY_REGISTERED" };
  }

  const now = new Date();
  const currentPending = await prisma.pendingRegistration.findUnique({
    where: { email },
  });

  if (currentPending) {
    const elapsedMs = now.getTime() - currentPending.lastSentAt.getTime();
    if (elapsedMs < VERIFICATION_RESEND_COOLDOWN_MS) {
      return {
        ok: false,
        reason: "RESEND_COOLDOWN",
        retryAfterMs: VERIFICATION_RESEND_COOLDOWN_MS - elapsedMs,
      };
    }
  }

  const code = generateVerificationCode();
  const codeHash = hashVerificationCode(code);
  const passwordHash = await hashPassword(payload.password);

  await prisma.pendingRegistration.upsert({
    where: { email },
    create: {
      email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      passwordHash,
      codeHash,
      codeExpiresAt: verificationCodeExpiresAt(now),
      attempts: 0,
      lastSentAt: now,
    },
    update: {
      firstName: payload.firstName,
      lastName: payload.lastName,
      passwordHash,
      codeHash,
      codeExpiresAt: verificationCodeExpiresAt(now),
      attempts: 0,
      lastSentAt: now,
    },
  });

  try {
    await sendVerificationCodeEmail({
      email,
      firstName: payload.firstName,
      code,
    });
  } catch {
    return { ok: false, reason: "EMAIL_SERVICE_UNAVAILABLE" };
  }

  return { ok: true };
}

export async function resendRegistrationCode(emailInput: string) {
  const email = normalizeEmail(emailInput);
  const pending = await prisma.pendingRegistration.findUnique({ where: { email } });

  if (!pending) {
    return { ok: false, reason: "NOT_FOUND" as const };
  }

  const elapsedMs = Date.now() - pending.lastSentAt.getTime();
  if (elapsedMs < VERIFICATION_RESEND_COOLDOWN_MS) {
    return {
      ok: false,
      reason: "RESEND_COOLDOWN" as const,
      retryAfterMs: VERIFICATION_RESEND_COOLDOWN_MS - elapsedMs,
    };
  }

  const code = generateVerificationCode();
  const codeHash = hashVerificationCode(code);
  const now = new Date();

  await prisma.pendingRegistration.update({
    where: { email },
    data: {
      codeHash,
      codeExpiresAt: verificationCodeExpiresAt(now),
      attempts: 0,
      lastSentAt: now,
    },
  });

  try {
    await sendVerificationCodeEmail({
      email,
      firstName: pending.firstName,
      code,
    });
  } catch {
    return { ok: false, reason: "EMAIL_SERVICE_UNAVAILABLE" as const };
  }

  return { ok: true } as const;
}

type VerifyPendingCodeOptions = {
  email: string;
  code: string;
  existingOAuthUserId?: string;
};

export async function verifyPendingCode({
  email: emailInput,
  code,
  existingOAuthUserId,
}: VerifyPendingCodeOptions) {
  const email = normalizeEmail(emailInput);
  const pending = await prisma.pendingRegistration.findUnique({
    where: { email },
  });

  if (!pending) {
    return { ok: false, reason: "NOT_FOUND" as const };
  }

  const now = Date.now();
  if (pending.codeExpiresAt.getTime() < now) {
    return { ok: false, reason: "EXPIRED" as const };
  }

  if (pending.attempts >= VERIFICATION_MAX_ATTEMPTS) {
    return { ok: false, reason: "TOO_MANY_ATTEMPTS" as const };
  }

  const matches = hashesMatch(pending.codeHash, code);
  if (!matches) {
    const updated = await prisma.pendingRegistration.update({
      where: { email },
      data: {
        attempts: { increment: 1 },
      },
      select: {
        attempts: true,
      },
    });

    if (updated.attempts >= VERIFICATION_MAX_ATTEMPTS) {
      return { ok: false, reason: "TOO_MANY_ATTEMPTS" as const };
    }

    return { ok: false, reason: "INVALID_CODE" as const };
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existingUser && (!existingOAuthUserId || existingUser.id !== existingOAuthUserId)) {
    return { ok: false, reason: "EMAIL_ALREADY_REGISTERED" as const };
  }

  if (existingOAuthUserId) {
    await prisma.user.update({
      where: { id: existingOAuthUserId },
      data: {
        email,
        emailVerified: new Date(),
        requiresEmailVerification: false,
      },
    });
  } else {
    await prisma.user.create({
      data: {
        email,
        firstName: pending.firstName,
        lastName: pending.lastName,
        name: `${pending.firstName} ${pending.lastName}`,
        passwordHash: pending.passwordHash,
        emailVerified: new Date(),
      },
    });
  }

  await prisma.pendingRegistration.delete({
    where: { email },
  });

  return { ok: true } as const;
}

export async function startOAuthEmailVerification({
  userId,
  firstName,
  lastName,
  email,
}: {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
}) {
  const normalizedEmail = normalizeEmail(email);
  const existing = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: { id: true },
  });

  if (existing && existing.id !== userId) {
    return { ok: false, reason: "EMAIL_ALREADY_REGISTERED" as const };
  }

  const now = new Date();
  const currentPending = await prisma.pendingRegistration.findUnique({
    where: { email: normalizedEmail },
  });
  if (currentPending) {
    const elapsedMs = now.getTime() - currentPending.lastSentAt.getTime();
    if (elapsedMs < VERIFICATION_RESEND_COOLDOWN_MS) {
      return {
        ok: false,
        reason: "RESEND_COOLDOWN" as const,
        retryAfterMs: VERIFICATION_RESEND_COOLDOWN_MS - elapsedMs,
      };
    }
  }

  const code = generateVerificationCode();
  const codeHash = hashVerificationCode(code);

  await prisma.pendingRegistration.upsert({
    where: { email: normalizedEmail },
    create: {
      email: normalizedEmail,
      firstName,
      lastName,
      passwordHash: await hashPassword(randomUUID()),
      codeHash,
      codeExpiresAt: new Date(now.getTime() + VERIFICATION_CODE_TTL_MS),
      attempts: 0,
      lastSentAt: now,
    },
    update: {
      firstName,
      lastName,
      codeHash,
      codeExpiresAt: new Date(now.getTime() + VERIFICATION_CODE_TTL_MS),
      attempts: 0,
      lastSentAt: now,
    },
  });

  try {
    await sendVerificationCodeEmail({
      email: normalizedEmail,
      firstName,
      code,
    });
  } catch {
    return { ok: false, reason: "EMAIL_SERVICE_UNAVAILABLE" as const };
  }

  return { ok: true } as const;
}
