import { PublicShell } from "@/components/layout/public-shell";
import { VerifyEmailForm } from "@/app/auth/verify-email/verify-email-form";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams?: Promise<{ email?: string }>;
}) {
  const params = await searchParams;

  return (
    <PublicShell>
      <section className="mx-auto flex w-full max-w-6xl items-center px-4 py-12 sm:px-6">
        <div className="mx-auto w-full max-w-md rounded-xl border border-strong bg-card p-6">
          <VerifyEmailForm defaultEmail={params?.email} mode="register" />
        </div>
      </section>
    </PublicShell>
  );
}
