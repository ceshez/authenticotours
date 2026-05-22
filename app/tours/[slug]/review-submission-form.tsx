"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";

import {
  submitReviewAction,
  type TourInteractionState,
} from "@/app/tours/[slug]/actions";
import { InlineActionFeedback } from "@/components/states/inline-action-feedback";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/ui/submit-button";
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
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast.success("Your review was submitted for approval.");
      formRef.current?.reset();
      return;
    }

    if (state.error) {
      toast.error("We couldn't submit your review. Please try again.");
    }
  }, [state]);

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
    <form
      ref={formRef}
      action={formAction}
      className="space-y-3 rounded-xl border border-border bg-card p-4"
    >
      <input type="hidden" name="tourSlug" value={tourSlug} />
      <div className="space-y-1.5">
        <Label htmlFor="rating">Rating</Label>
        <select
          id="rating"
          name="rating"
          defaultValue="5"
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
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
      {state.error ? <InlineActionFeedback tone="error" message={state.error} /> : null}
      {state.success ? (
        <InlineActionFeedback
          tone="success"
          message="Your review will appear publicly once it is approved by Authenticotours."
        />
      ) : null}
      <SubmitButton
        idleLabel="Submit review"
        pendingLabel="Submitting review..."
        className="bg-primary hover:bg-primary/90"
      />
    </form>
  );
}
