import type { Role } from "@prisma/client";
import type { Session } from "next-auth";

export function isAdmin(role?: Role | null) {
  return role === "ADMIN";
}

export function isOwner(role?: Role | null) {
  return role === "OWNER";
}

export function isDeveloper(role?: Role | null) {
  return role === "DEVELOPER";
}

export function canAccessAdmin(role?: Role | null) {
  return isAdmin(role) || isOwner(role);
}

export function canAccessDeveloper(role?: Role | null) {
  return isAdmin(role) || isDeveloper(role);
}

export function canSubmitCustomerActions(session: Session | null) {
  if (!session?.user) {
    return false;
  }

  return (
    session.user.emailVerified === true &&
    session.user.requiresEmailVerification === false
  );
}
