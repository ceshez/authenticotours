"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  submitBookingAction,
  type TourInteractionState,
} from "@/app/tours/[slug]/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: TourInteractionState = {};

export function BookingRequestForm({
  tourSlug,
  isAuthenticated,
  canSubmit,
}: {
  tourSlug: string;
  isAuthenticated: boolean;
  canSubmit: boolean;
}) {
  const [state, formAction] = useActionState(submitBookingAction, initialState);

  if (!isAuthenticated) {
    return (
      <p className="text-xs leading-5 text-body-muted">
        Please sign in or create an account to submit a booking request.
      </p>
    );
  }

  if (!canSubmit) {
    return (
      <p className="text-xs leading-5 text-[#8b642d]">
        Please verify your email before submitting bookings.
      </p>
    );
  }

  return (
    <form action={formAction} className="space-y-3">
      <input type="hidden" name="tourSlug" value={tourSlug} />
      <div className="space-y-1.5">
        <Label htmlFor="preferredDate">Preferred date</Label>
        <Input id="preferredDate" name="preferredDate" type="date" required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="guestCount">Guests</Label>
        <Input id="guestCount" name="guestCount" type="number" min={1} max={30} required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone">Phone / WhatsApp</Label>
        <Input id="phone" name="phone" placeholder="+506 6000 0000" required />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">Special request (optional)</Label>
        <Textarea id="message" name="message" rows={3} />
      </div>
      {state.error ? <p className="text-xs text-destructive">{state.error}</p> : null}
      {state.success ? <p className="text-xs text-primary">{state.success}</p> : null}
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={pending}>
      {pending ? "Submitting..." : "Send booking request"}
    </Button>
  );
}
