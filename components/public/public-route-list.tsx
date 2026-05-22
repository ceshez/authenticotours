import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const routes = [
  { href: "/tours", label: "Tours" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/auth/login", label: "Login" },
  { href: "/auth/register", label: "Register" },
];

export function PublicRouteList() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {routes.map((route) => (
        <Button
          key={route.href}
          asChild
          variant="outline"
          className="justify-between"
        >
          <Link href={route.href}>
            {route.label}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      ))}
    </div>
  );
}
