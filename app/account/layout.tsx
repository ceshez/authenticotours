import type { ReactNode } from "react";

import { AccountShell } from "@/components/layout/account-shell";
import { requireAuth } from "@/lib/auth-guards";

export default async function AccountLayout({ children }: { children: ReactNode }) {
  await requireAuth("/account");
  return <AccountShell>{children}</AccountShell>;
}
