"use client";

import Link from "next/link";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

import { registerAction, type RegisterActionState } from "@/app/auth/register/actions";
import { PasswordInput } from "@/components/auth/password-input";
import { InlineActionFeedback } from "@/components/states/inline-action-feedback";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";

const initialState: RegisterActionState = {};

export function RegisterForm({ defaultEmail }: { defaultEmail?: string }) {
  const [state, formAction] = useActionState(registerAction, initialState);

  useEffect(() => {
    if (!state.formError) {
      return;
    }

    toast.error(state.formError);
  }, [state]);

  return (
    <>
      <p className="text-sm uppercase tracking-[0.14em] text-secondary">Account</p>
      <h1 className="mt-2 text-3xl font-semibold">Create your account</h1>
      <p className="mt-1 text-sm text-body-muted">
        Save favorite tours and manage upcoming bookings in one place.
      </p>

      <form action={formAction} className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="firstName"
            name="firstName"
            label="First name"
            placeholder="Sofia"
            error={state.fieldErrors?.firstName}
          />
          <Field
            id="lastName"
            name="lastName"
            label="Last name"
            placeholder="Rodriguez"
            error={state.fieldErrors?.lastName}
          />
        </div>

        <Field
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="you@email.com"
          defaultValue={defaultEmail}
          error={state.fieldErrors?.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="Create a secure password"
          autoComplete="new-password"
          showAriaLabel="Show password"
          hideAriaLabel="Hide password"
          error={state.fieldErrors?.password}
        />

        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          showAriaLabel="Show password confirmation"
          hideAriaLabel="Hide password confirmation"
          error={state.fieldErrors?.confirmPassword}
        />

        {state.formError ? <InlineActionFeedback tone="error" message={state.formError} /> : null}

        <SubmitButton
          idleLabel="Create account"
          pendingLabel="Creating account..."
          className="w-full bg-primary hover:bg-primary/90"
        />
      </form>

      <p className="mt-4 text-sm text-body-muted">
        Already have an account?{" "}
        <Link href="/auth/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}

function Field({
  id,
  name,
  label,
  error,
  ...props
}: React.ComponentProps<typeof Input> & {
  label: string;
  error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={name} aria-invalid={Boolean(error)} {...props} />
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
