"use client";

import { useActionState, useEffect, useState } from "react";
import { ReviewStatus } from "@prisma/client";
import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";

import {
  moderateReviewAction,
  type ReviewModerationActionState,
} from "@/app/admin/reviews/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const initialState: ReviewModerationActionState = {
  success: false,
};

export function ReviewModerationActions({
  reviewId,
  status,
}: {
  reviewId: string;
  status: ReviewStatus;
}) {
  const [state, formAction] = useActionState(moderateReviewAction, initialState);
  const [currentStatus, setCurrentStatus] = useState<ReviewStatus>(status);
  const [pendingStatus, setPendingStatus] = useState<ReviewStatus | null>(null);

  useEffect(() => {
    if (state.success && state.message) {
      toast.success(state.message);
      if (state.status) {
        setCurrentStatus(state.status);
      }
      setPendingStatus(null);
      return;
    }

    if (!state.success && state.error) {
      toast.error(state.error);
      setPendingStatus(null);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-2">
      <input type="hidden" name="reviewId" value={reviewId} />
      <div className="flex items-center gap-2">
        <Badge variant="outline">{currentStatus}</Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <ModerationSubmitButton
          status="APPROVED"
          label="Approve"
          pendingLabel="Approving..."
          activeStatus={currentStatus}
          pendingStatus={pendingStatus}
          setPendingStatus={setPendingStatus}
        />
        <ModerationSubmitButton
          status="REJECTED"
          label="Reject"
          pendingLabel="Rejecting..."
          activeStatus={currentStatus}
          pendingStatus={pendingStatus}
          setPendingStatus={setPendingStatus}
        />
        <ModerationSubmitButton
          status="HIDDEN"
          label="Hide"
          pendingLabel="Hiding..."
          activeStatus={currentStatus}
          pendingStatus={pendingStatus}
          setPendingStatus={setPendingStatus}
        />
      </div>
    </form>
  );
}

function ModerationSubmitButton({
  status,
  label,
  pendingLabel,
  activeStatus,
  pendingStatus,
  setPendingStatus,
}: {
  status: ReviewStatus;
  label: string;
  pendingLabel: string;
  activeStatus: ReviewStatus;
  pendingStatus: ReviewStatus | null;
  setPendingStatus: (value: ReviewStatus | null) => void;
}) {
  const { pending } = useFormStatus();
  const isPendingAction = pending && pendingStatus === status;

  return (
    <Button
      type="submit"
      name="status"
      value={status}
      size="sm"
      variant="outline"
      disabled={pending || activeStatus === status}
      onClick={() => setPendingStatus(status)}
    >
      {isPendingAction ? <Loader2 className="size-4 animate-spin" /> : null}
      {isPendingAction ? pendingLabel : label}
    </Button>
  );
}
