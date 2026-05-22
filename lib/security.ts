import { createHash, randomInt } from "crypto";
import bcrypt from "bcryptjs";

const VERIFICATION_CODE_MIN = 100000;
const VERIFICATION_CODE_MAX = 1000000;

export const VERIFICATION_CODE_TTL_MS = 10 * 60 * 1000;
export const VERIFICATION_RESEND_COOLDOWN_MS = 60 * 1000;
export const VERIFICATION_MAX_ATTEMPTS = 5;

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(password: string, passwordHash: string) {
  return bcrypt.compare(password, passwordHash);
}

export function generateVerificationCode() {
  return String(randomInt(VERIFICATION_CODE_MIN, VERIFICATION_CODE_MAX));
}

export function hashVerificationCode(code: string) {
  return createHash("sha256").update(code).digest("hex");
}

export function verificationCodeExpiresAt(now = new Date()) {
  return new Date(now.getTime() + VERIFICATION_CODE_TTL_MS);
}
