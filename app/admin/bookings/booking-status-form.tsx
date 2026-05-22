"use client";

import { useActionState, useEffect, useState } from "react";
import { BookingStatus } from "@prisma/client";
import { toast } from "sonner";

import {
  updateBookingStatusAction,
  type BookingStatusActionState,
} from "@/app/admin/bookings/actions";
import { Badge } from "@/components/ui/badge";
import { SubmitButton } from "@/components/ui/submit-button";

const initialState: BookingStatusActionState = {
  success: false,
};

export function BookingStatusForm({
  bookingId,
  status,
}: {
  bookingId: string;
  status: BookingStatus;
}) {
  const [state, formAction] = useActionState(updateBookingStatusAction, initialState);
  const [selectedStatus, setSelectedStatus] = useState<BookingStatus>(status);
  const [currentStatus, setCurrentStatus] = useState<BookingStatus>(status);

  useEffect(() => {
    if (state.success && state.message) {
      toast.success(state.message);
      if (state.status) {
        setCurrentStatus(state.status);
      }
      return;
    }

    if (!state.success && state.error) {
      toast.error(state.error);
      setSelectedStatus(currentStatus);
    }
  }, [currentStatus, state]);

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="bookingId" value={bookingId} />
      <select
        name="status"
        value={selectedStatus}
        onChange={(event) => setSelectedStatus(event.target.value as BookingStatus)}
        className="h-8 rounded-md border border-input bg-background px-2 text-xs transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {Object.values(BookingStatus).map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>
      <SubmitButton
        idleLabel="Save"
        pendingLabel="Updating status..."
        size="xs"
        variant="outline"
      />
      <Badge variant="outline">{currentStatus}</Badge>
    </form>
  );
}
