"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import {
  submitReviewAction,
  type TourInteractionState,
} from "@/app/tours/[slug]/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: TourInteractionState = {};

export function ReviewSubmissionForm({
  tourSlug,
  isAuthenticated,
  canSubmit,
}: {
  tourSlug: string;
  isAuthenticated: boolean;
  canSubmit: boolean;
}) {
  const [state, formAction] = useActionState(submitReviewAction, initialState);

  if (!isAuthenticated) {
    return (
      <p className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-body-muted">
        Please create an account or sign in to submit a review.
      </p>
    );
  }

  if (!canSubmit) {
    return (
      <p className="rounded-lg border border-[#b78743] bg-[#b78743]/10 px-4 py-3 text-sm text-[#8b642d]">
        Please verify your email before submitting reviews.
      </p>
    );
  }

  return (
    <form action={formAction} className="space-y-3 rounded-xl border border-border bg-card p-4">
      <input type="hidden" name="tourSlug" value={tourSlug} />
      <div className="space-y-1.5">
        <Label htmlFor="rating">Rating</Label>
        <select
          id="rating"
          name="rating"
          defaultValue="5"
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Very good</option>
          <option value="3">3 - Good</option>
          <option value="2">2 - Fair</option>
          <option value="1">1 - Needs improvement</option>
        </select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="comment">Comment</Label>
        <Textarea
          id="comment"
          name="comment"
          rows={4}
          placeholder="Share your experience with this tour..."
          required
        />
      </div>
      {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
      {state.success ? <p className="text-sm text-primary">{state.success}</p> : null}
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={pending}>
      {pending ? "Submitting..." : "Submit review"}
    </Button>
  );
}
