import { redirect } from "next/navigation";

import { VerifyEmailForm } from "@/app/auth/verify-email/verify-email-form";
import { PublicShell } from "@/components/layout/public-shell";
import { auth } from "@/lib/auth";

export default async function CompleteEmailPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/auth/login?callbackUrl=/auth/complete-email");
  }

  if (!session.user.requiresEmailVerification) {
    redirect("/account");
  }

  return (
    <PublicShell>
      <section className="mx-auto flex w-full max-w-6xl items-center px-4 py-12 sm:px-6">
        <div className="mx-auto w-full max-w-md rounded-xl border border-strong bg-card p-6">
          <VerifyEmailForm defaultEmail={session.user.email ?? ""} mode="oauth" />
        </div>
      </section>
    </PublicShell>
  );
}
