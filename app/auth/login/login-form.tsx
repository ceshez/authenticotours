"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { getProviders, signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema } from "@/lib/validations/auth";

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm({
  defaultEmail,
  callbackUrl,
  verified,
  registered,
}: {
  defaultEmail?: string;
  callbackUrl?: string;
  verified?: boolean;
  registered?: boolean;
}) {
  const [formError, setFormError] = useState<string | null>(null);
  const [providerLoading, setProviderLoading] = useState<string | null>(null);
  const [oauthProviders, setOauthProviders] = useState<string[]>([]);
  const registeredToastShown = useRef(false);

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

  useEffect(() => {
    if (!registered || registeredToastShown.current) {
      return;
    }

    const storageKey = `authenticotours:registered-toast:${defaultEmail ?? "new-account"}`;
    if (typeof window !== "undefined" && window.sessionStorage.getItem(storageKey)) {
      registeredToastShown.current = true;
      return;
    }

    toast.success("Account created successfully.");
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(storageKey, "1");
    }
    registeredToastShown.current = true;
  }, [defaultEmail, registered]);

  async function onSubmit(values: LoginFormValues) {
    setFormError(null);
    const result = await signIn("credentials", {
      ...values,
      redirect: false,
      callbackUrl: safeCallbackUrl,
    });

    if (result?.error) {
      const message = "Invalid email or password.";
      setFormError(message);
      toast.error(message);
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
      {registered ? (
        <p className="mt-4 rounded-md border border-[#2f7a59] bg-[#2f7a59]/10 px-3 py-2 text-sm text-[#245f46]">
          Account created successfully. You can sign in now.
        </p>
      ) : null}

      <form className="mt-6 space-y-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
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

        <PasswordInput
          id="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          showAriaLabel="Show password"
          hideAriaLabel="Hide password"
          error={form.formState.errors.password?.message}
          {...form.register("password")}
        />

        {formError ? <p className="text-sm text-destructive">{formError}</p> : null}

        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" />
              Signing in...
            </span>
          ) : (
            "Sign in"
          )}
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
              {providerLoading === "google" ? <Loader2 className="size-4 animate-spin" /> : null}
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
              {providerLoading === "facebook" ? <Loader2 className="size-4 animate-spin" /> : null}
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
              {providerLoading === "twitter" ? <Loader2 className="size-4 animate-spin" /> : null}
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
