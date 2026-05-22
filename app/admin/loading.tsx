import { LoadingState } from "@/components/states/loading-state";

export default function AdminLoading() {
  return (
    <LoadingState
      title="Loading admin dashboard"
      description="Fetching the latest bookings, reviews, and account activity."
    />
  );
}
