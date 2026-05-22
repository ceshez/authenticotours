"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { getProviders, signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema } from "@/lib/validations/auth";

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm({
  defaultEmail,
  callbackUrl,
  verified,
}: {
  defaultEmail?: string;
  callbackUrl?: string;
  verified?: boolean;
}) {
  const [formError, setFormError] = useState<string | null>(null);
  const [providerLoading, setProviderLoading] = useState<string | null>(null);
  const [oauthProviders, setOauthProviders] = useState<string[]>([]);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: defaultEmail ?? "",
      password: "",
    },
  });

  const safeCallbackUrl = useMemo(() => callbackUrl || "/account", [callbackUrl]);

  useEffect(() => {
    getProviders().then((providers) => {
      if (!providers) {
        setOauthProviders([]);
        return;
      }

      setOauthProviders(
        Object.values(providers)
          .map((provider) => provider.id)
          .filter((id) => id !== "credentials")
      );
    });
  }, []);

  async function onSubmit(values: LoginFormValues) {
    setFormError(null);
    const result = await signIn("credentials", {
      ...values,
      redirect: false,
      callbackUrl: safeCallbackUrl,
    });

    if (result?.error) {
      if (result.error.includes("EMAIL_NOT_VERIFIED")) {
        setFormError("Please verify your email before signing in.");
        return;
      }

      setFormError("Invalid email or password.");
      return;
    }

    if (result?.url) {
      window.location.href = result.url;
      return;
    }

    window.location.href = safeCallbackUrl;
  }

  async function onOAuthSignIn(provider: "google" | "facebook" | "twitter") {
    setFormError(null);
    setProviderLoading(provider);
    await signIn(provider, { callbackUrl: safeCallbackUrl });
  }

  return (
    <>
      <p className="text-sm uppercase tracking-[0.14em] text-secondary">Account</p>
      <h1 className="mt-2 text-3xl font-semibold">Welcome back</h1>
      <p className="mt-1 text-sm text-body-muted">
        Sign in to view bookings, favorites, and account details.
      </p>

      {verified ? (
        <p className="mt-4 rounded-md border border-[#2f7a59] bg-[#2f7a59]/10 px-3 py-2 text-sm text-[#245f46]">
          Your account is verified. You can now sign in.
        </p>
      ) : null}

      <form
        className="mt-6 space-y-4"
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
      >
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@email.com"
            autoComplete="email"
            {...form.register("email")}
          />
          {form.formState.errors.email ? (
            <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            {...form.register("password")}
          />
          {form.formState.errors.password ? (
            <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
          ) : null}
        </div>

        {formError ? <p className="text-sm text-destructive">{formError}</p> : null}

        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      {oauthProviders.length > 0 ? (
        <div className="mt-6 space-y-2">
          {oauthProviders.includes("google") ? (
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => onOAuthSignIn("google")}
              disabled={providerLoading !== null}
            >
              {providerLoading === "google" ? (
                <Loader2 className="size-4 animate-spin" />
              ) : null}
              Continue with Google
            </Button>
          ) : null}
          {oauthProviders.includes("facebook") ? (
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => onOAuthSignIn("facebook")}
              disabled={providerLoading !== null}
            >
              {providerLoading === "facebook" ? (
                <Loader2 className="size-4 animate-spin" />
              ) : null}
              Continue with Facebook
            </Button>
          ) : null}
          {oauthProviders.includes("twitter") ? (
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => onOAuthSignIn("twitter")}
              disabled={providerLoading !== null}
            >
              {providerLoading === "twitter" ? (
                <Loader2 className="size-4 animate-spin" />
              ) : null}
              Continue with X / Twitter
            </Button>
          ) : null}
        </div>
      ) : null}

      <p className="mt-4 text-sm text-body-muted">
        New to Authenticotours?{" "}
        <Link href="/auth/register" className="font-medium text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
