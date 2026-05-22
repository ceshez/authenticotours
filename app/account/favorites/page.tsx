import { EmptyState } from "@/components/states/empty-state";
import { TourGrid } from "@/components/public/tour-grid";
import { tours } from "@/lib/mock-data";

export default function AccountFavoritesPage() {
  const favoriteTours = tours.slice(1, 4);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Favorite tours</h1>
        <p className="mt-1 text-sm text-body-muted">
          Static preview of saved experiences for later booking.
        </p>
      </div>
      <TourGrid tours={favoriteTours} />
      <EmptyState
        title="No family-only favorites yet"
        description="As users filter by trip type, this section can show segmented saved lists."
      />
    </section>
  );
}
