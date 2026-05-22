import Link from "next/link";
import type { ReactNode } from "react";
import { Heart, LayoutDashboard, Ticket } from "lucide-react";

import { PublicNavbar } from "@/components/public/public-navbar";
import { PublicFooter } from "@/components/public/public-footer";
import { Button } from "@/components/ui/button";

const accountLinks = [
  { href: "/account", label: "Overview", icon: LayoutDashboard },
  { href: "/account/bookings", label: "Bookings", icon: Ticket },
  { href: "/account/favorites", label: "Favorites", icon: Heart },
];

export function AccountShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <PublicNavbar />
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <section className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-secondary">
            My account
          </p>
          <div className="flex flex-wrap gap-2">
            {accountLinks.map((link) => (
              <Button key={link.href} asChild variant="outline" size="sm">
                <Link href={link.href} className="inline-flex items-center gap-1.5">
                  <link.icon className="size-3.5" />
                  {link.label}
                </Link>
              </Button>
            ))}
          </div>
        </section>
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
