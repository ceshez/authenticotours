import { Role } from "@prisma/client";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { canAccessAdmin, canAccessDeveloper } from "@/lib/permissions";

function toCallbackUrl(pathname: string) {
  return `/auth/login?callbackUrl=${encodeURIComponent(pathname)}`;
}

export async function requireAuth(pathname: string) {
  const session = await auth();
  if (!session?.user) {
    redirect(toCallbackUrl(pathname));
  }

  return session;
}

export async function requireAdminAccess(pathname: string) {
  const session = await requireAuth(pathname);
  if (!canAccessAdmin(session.user.role)) {
    redirect("/");
  }

  return session;
}

export async function requireDeveloperAccess(pathname: string) {
  const session = await requireAuth(pathname);
  if (!canAccessDeveloper(session.user.role)) {
    redirect("/");
  }

  return session;
}

export function assertRole(role: Role, allowedRoles: Role[]) {
  return allowedRoles.includes(role);
}
