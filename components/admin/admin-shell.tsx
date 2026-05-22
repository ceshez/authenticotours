import type { ReactNode } from "react";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminTopbar } from "@/components/admin/admin-topbar";

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-secondary text-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-6 sm:px-6 lg:grid-cols-[16rem_1fr]">
        <AdminSidebar />
        <div className="space-y-4">
          <AdminTopbar />
          {children}
        </div>
      </div>
    </div>
  );
}
