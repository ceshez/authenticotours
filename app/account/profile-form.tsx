"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";

import {
  updateProfileAction,
  type ProfileActionState,
} from "@/app/account/actions";
import { InlineActionFeedback } from "@/components/states/inline-action-feedback";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";

const initialState: ProfileActionState = {};

export function ProfileForm({
  firstName,
  lastName,
  phone,
}: {
  firstName: string;
  lastName: string;
  phone?: string | null;
}) {
  const [state, formAction] = useActionState(updateProfileAction, initialState);

  useEffect(() => {
    if (state.success) {
      toast.success("Profile updated successfully.");
      return;
    }

    if (state.error) {
      toast.error(state.error);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="firstName">First name</Label>
          <Input
            id="firstName"
            name="firstName"
            defaultValue={firstName}
            aria-invalid={Boolean(state.fieldErrors?.firstName)}
          />
          {state.fieldErrors?.firstName ? (
            <p className="text-xs text-destructive">{state.fieldErrors.firstName}</p>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lastName">Last name</Label>
          <Input
            id="lastName"
            name="lastName"
            defaultValue={lastName}
            aria-invalid={Boolean(state.fieldErrors?.lastName)}
          />
          {state.fieldErrors?.lastName ? (
            <p className="text-xs text-destructive">{state.fieldErrors.lastName}</p>
          ) : null}
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone">Phone / WhatsApp</Label>
        <Input
          id="phone"
          name="phone"
          defaultValue={phone ?? ""}
          aria-invalid={Boolean(state.fieldErrors?.phone)}
        />
        {state.fieldErrors?.phone ? (
          <p className="text-xs text-destructive">{state.fieldErrors.phone}</p>
        ) : null}
      </div>
      {state.error ? <InlineActionFeedback tone="error" message={state.error} /> : null}
      {state.success ? <InlineActionFeedback tone="success" message={state.success} /> : null}
      <SubmitButton
        idleLabel="Save profile"
        pendingLabel="Saving changes..."
        className="bg-primary hover:bg-primary/90"
      />
    </form>
  );
}
