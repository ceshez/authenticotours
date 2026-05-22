import { Bell, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AdminTopbar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-body-muted">
          Authenticotours Admin
        </p>
        <h1 className="text-xl font-semibold">Business Operations</h1>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2 top-2.5 size-4 text-muted-foreground" />
          <Input className="w-56 pl-8" placeholder="Search tours, bookings..." />
        </div>
        <Button variant="outline" size="icon-sm" aria-label="Notifications">
          <Bell className="size-4" />
        </Button>
      </div>
    </div>
  );
}
