import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdminAccess } from "@/lib/auth-guards";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdminAccess("/admin");
  return <AdminShell>{children}</AdminShell>;
}
