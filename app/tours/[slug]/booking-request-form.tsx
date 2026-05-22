"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";

import {
  submitBookingAction,
  type TourInteractionState,
} from "@/app/tours/[slug]/actions";
import { InlineActionFeedback } from "@/components/states/inline-action-feedback";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";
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
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast.success("Your booking request has been sent.");
      formRef.current?.reset();
      return;
    }

    if (state.error) {
      toast.error("We couldn't send your booking request. Please try again.");
    }
  }, [state]);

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
    <form ref={formRef} action={formAction} className="space-y-3">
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
      {state.error ? <InlineActionFeedback tone="error" message={state.error} /> : null}
      {state.success ? (
        <InlineActionFeedback
          tone="success"
          message="We received your request. Its current status is Pending."
        />
      ) : null}
      <SubmitButton
        idleLabel="Send booking request"
        pendingLabel="Sending request..."
        className="w-full bg-primary hover:bg-primary/90"
      />
    </form>
  );
}
