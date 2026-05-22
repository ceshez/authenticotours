"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import {
  resendCodeAction,
  sendOAuthEmailCodeAction,
  verifyCodeAction,
  type VerifyEmailState,
} from "@/app/auth/verify-email/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: VerifyEmailState = {};

export function VerifyEmailForm({
  defaultEmail,
  mode,
}: {
  defaultEmail?: string;
  mode?: "register" | "oauth";
}) {
  const [email, setEmail] = useState(defaultEmail ?? "");
  const [verifyState, verifyFormAction] = useActionState(verifyCodeAction, initialState);
  const [resendState, resendFormAction] = useActionState(resendCodeAction, initialState);
  const [oauthSendState, oauthSendAction] = useActionState(
    sendOAuthEmailCodeAction,
    initialState
  );

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm uppercase tracking-[0.14em] text-secondary">
          Email verification
        </p>
        <h1 className="text-3xl font-semibold">
          {mode === "oauth" ? "Verify your email to continue" : "Enter your 6-digit code"}
        </h1>
        <p className="text-sm text-body-muted">
          {mode === "oauth"
            ? "To enable bookings and reviews, confirm a valid email for your account."
            : "We sent a verification code to your email. The code expires in 10 minutes."}
        </p>
      </div>

      {mode === "oauth" ? (
        <form action={oauthSendAction} className="space-y-3 rounded-lg border border-border p-4">
          <Label htmlFor="oauth-email">Email address</Label>
          <Input
            id="oauth-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@email.com"
          />
          {oauthSendState.error ? (
            <p className="text-sm text-destructive">{oauthSendState.error}</p>
          ) : null}
          {oauthSendState.success ? (
            <p className="text-sm text-primary">{oauthSendState.success}</p>
          ) : null}
          <SubmitButton label="Send verification code" loadingLabel="Sending..." />
        </form>
      ) : null}

      <form action={verifyFormAction} className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@email.com"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="code">Verification code</Label>
          <Input
            id="code"
            name="code"
            inputMode="numeric"
            placeholder="123456"
            maxLength={6}
          />
        </div>
        {verifyState.error ? <p className="text-sm text-destructive">{verifyState.error}</p> : null}
        {verifyState.success ? <p className="text-sm text-primary">{verifyState.success}</p> : null}
        <SubmitButton label="Verify account" loadingLabel="Verifying..." />
      </form>

      <form action={resendFormAction} className="space-y-2">
        <input type="hidden" name="email" value={email} />
        {resendState.error ? <p className="text-sm text-destructive">{resendState.error}</p> : null}
        {resendState.success ? <p className="text-sm text-primary">{resendState.success}</p> : null}
        <Button type="submit" variant="outline" className="w-full">
          Resend code
        </Button>
      </form>
    </div>
  );
}

function SubmitButton({ label, loadingLabel }: { label: string; loadingLabel: string }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={pending}>
      {pending ? loadingLabel : label}
    </Button>
  );
}
