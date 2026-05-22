import type { ReactNode } from "react";

import { DeveloperShell } from "@/components/developer/developer-shell";
import { requireDeveloperAccess } from "@/lib/auth-guards";

export default async function DeveloperLayout({ children }: { children: ReactNode }) {
  await requireDeveloperAccess("/developer");
  return <DeveloperShell>{children}</DeveloperShell>;
}
