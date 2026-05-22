"use client";

import Link from "next/link";
import { useState } from "react";
import { Loader2, LogOut, UserCircle2 } from "lucide-react";
import { signOut } from "next-auth/react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type AuthMenuProps = {
  image?: string | null;
  name?: string | null;
  email?: string | null;
  role: "USER" | "OWNER" | "DEVELOPER" | "ADMIN";
  canAccessAdmin: boolean;
  canAccessDeveloper: boolean;
};

export function AuthMenu({
  image,
  name,
  email,
  role,
  canAccessAdmin,
  canAccessDeveloper,
}: AuthMenuProps) {
  const initials = getInitials(name ?? email ?? "Traveler");
  const [isSigningOut, setIsSigningOut] = useState(false);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="inline-flex items-center gap-2">
          <Avatar size="sm">
            {image ? <AvatarImage src={image} alt={name ?? "Account avatar"} /> : null}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <span className="max-w-36 truncate">{name ?? email ?? "My account"}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <p className="truncate font-medium">{name ?? "Traveler"}</p>
          <p className="truncate text-xs text-muted-foreground">{email ?? "Email not set"}</p>
          {process.env.NODE_ENV !== "production" ? (
            <p className="text-[10px] uppercase tracking-wide text-secondary">Role: {role}</p>
          ) : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/account">
            <UserCircle2 className="size-4" />
            Account
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/bookings">My bookings</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/favorites">Favorites</Link>
        </DropdownMenuItem>
        {canAccessAdmin ? (
          <DropdownMenuItem asChild>
            <Link href="/admin">Admin dashboard</Link>
          </DropdownMenuItem>
        ) : null}
        {canAccessDeveloper ? (
          <DropdownMenuItem asChild>
            <Link href="/developer">Developer area</Link>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={isSigningOut}
          onSelect={async (event) => {
            event.preventDefault();
            if (isSigningOut) {
              return;
            }
            try {
              setIsSigningOut(true);
              await signOut({ callbackUrl: "/" });
            } catch {
              setIsSigningOut(false);
              toast.error("We couldn't sign you out. Please try again.");
            }
          }}
        >
          {isSigningOut ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" />
              Signing out...
            </span>
          ) : (
            <>
              <LogOut className="size-4" />
              Logout
            </>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) {
    return "AT";
  }

  const [first, second] = words;
  return `${first?.[0] ?? ""}${second?.[0] ?? ""}`.toUpperCase();
}
