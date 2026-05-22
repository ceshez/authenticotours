import Link from "next/link";
import { Compass, MessageCircle } from "lucide-react";

import { AuthMenu } from "@/components/public/auth-menu";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { canAccessAdmin, canAccessDeveloper } from "@/lib/permissions";

const publicLinks = [
  { href: "/tours", label: "Tours" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export async function PublicNavbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-30 border-b border-strong bg-background/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-heading text-lg font-semibold tracking-tight text-foreground"
        >
          <Compass className="size-5 text-primary" />
          Authenticotours
        </Link>
        <nav className="flex flex-wrap items-center gap-2">
          {publicLinks.map((link) => (
            <Button key={link.href} asChild variant="ghost" size="sm">
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
          {!session?.user ? (
            <>
              <Button asChild variant="outline" size="sm">
                <Link href="/auth/login">Login</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/auth/register">Create account</Link>
              </Button>
            </>
          ) : (
            <AuthMenu
              image={session.user.image}
              name={session.user.name}
              email={session.user.email}
              role={session.user.role}
              canAccessAdmin={canAccessAdmin(session.user.role)}
              canAccessDeveloper={canAccessDeveloper(session.user.role)}
            />
          )}
          <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
            <Link href="/contact" className="inline-flex items-center gap-1.5">
              <MessageCircle className="size-3.5" />
              Contact
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
