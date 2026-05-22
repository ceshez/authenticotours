import { LoginForm } from "@/app/auth/login/login-form";
import { PublicShell } from "@/components/layout/public-shell";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<{
    callbackUrl?: string;
    verified?: string;
    registered?: string;
    email?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <PublicShell>
      <section className="mx-auto flex w-full max-w-6xl items-center px-4 py-12 sm:px-6">
        <div className="mx-auto w-full max-w-md rounded-xl border border-strong bg-card p-6">
          <LoginForm
            defaultEmail={params?.email}
            callbackUrl={params?.callbackUrl}
            verified={params?.verified === "1"}
            registered={params?.registered === "1"}
          />
        </div>
      </section>
    </PublicShell>
  );
}
