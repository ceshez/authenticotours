import { PublicShell } from "@/components/layout/public-shell";
import { RegisterForm } from "@/app/auth/register/register-form";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams?: Promise<{ email?: string }>;
}) {
  const params = await searchParams;

  return (
    <PublicShell>
      <section className="mx-auto flex w-full max-w-6xl items-center px-4 py-12 sm:px-6">
        <div className="mx-auto w-full max-w-md rounded-xl border border-strong bg-card p-6">
          <RegisterForm defaultEmail={params?.email} />
        </div>
      </section>
    </PublicShell>
  );
}
