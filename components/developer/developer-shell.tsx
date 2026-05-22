import Link from "next/link";
import type { ReactNode } from "react";

const developerLinks = [
  { href: "/developer", label: "Overview" },
  { href: "/developer/sections", label: "Sections" },
  { href: "/developer/site-config", label: "Site config" },
];

export function DeveloperShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#eef2f4] text-foreground">
      <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-6 sm:px-6 lg:grid-cols-[16rem_1fr]">
        <aside className="space-y-3 rounded-xl border border-[#c9d4d9] bg-[#f7fafb] p-3">
          <div className="border-b border-[#d3dde1] pb-3">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#3e5961]">
              developer-only
            </p>
            <h1 className="mt-1 text-lg font-semibold">Site controls</h1>
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            {developerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md border border-[#d2dde1] bg-white px-3 py-2 font-mono text-xs uppercase tracking-wide text-[#3e5961] transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="space-y-4 rounded-xl border border-[#c9d4d9] bg-white p-4 sm:p-6">
          <header className="border-b border-[#d4dee3] pb-4">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#3e5961]">
              Authenticotours developer
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">
              Structured configuration workspace
            </h2>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
