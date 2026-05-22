"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Map, MessageSquareQuote, Settings, Ticket } from "lucide-react";

import { cn } from "@/lib/utils";

const adminLinks = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/tours", label: "Tours", icon: Map },
  { href: "/admin/bookings", label: "Bookings", icon: Ticket },
  { href: "/admin/reviews", label: "Reviews", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="rounded-xl border border-strong bg-sidebar p-3">
      <p className="px-2 pb-3 pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-body-muted">
        Owner workspace
      </p>
      <nav className="space-y-1.5">
        {adminLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-2 rounded-md px-2.5 py-2 text-sm text-body-muted transition-colors hover:bg-white hover:text-foreground",
                isActive && "bg-white text-foreground shadow-sm"
              )}
            >
              <link.icon className="size-4 text-secondary" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
