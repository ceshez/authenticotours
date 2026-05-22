import type { Tour } from "@/lib/mock-data";
import { TourCard } from "@/components/public/tour-card";

export function TourGrid({ tours }: { tours: Tour[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
}
