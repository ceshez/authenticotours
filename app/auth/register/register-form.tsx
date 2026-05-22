"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { registerAction, type RegisterActionState } from "@/app/auth/register/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: RegisterActionState = {};

export function RegisterForm({ defaultEmail }: { defaultEmail?: string }) {
  const [state, formAction] = useActionState(registerAction, initialState);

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

        <Field
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Create a secure password"
          error={state.fieldErrors?.password}
        />

        <Field
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          type="password"
          placeholder="Repeat your password"
          error={state.fieldErrors?.confirmPassword}
        />

        {state.formError ? (
          <p className="text-sm text-destructive">{state.formError}</p>
        ) : null}

        <SubmitButton label="Create account" loadingLabel="Creating..." />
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

function SubmitButton({ label, loadingLabel }: { label: string; loadingLabel: string }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      className="w-full bg-primary hover:bg-primary/90"
      disabled={pending}
    >
      {pending ? loadingLabel : label}
    </Button>
  );
}
