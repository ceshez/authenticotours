import { ArrowUpDown } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { LoadingState } from "@/components/states/loading-state";
import { TourFilters } from "@/components/public/tour-filters";
import { TourGrid } from "@/components/public/tour-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories, tours } from "@/lib/mock-data";

export default function ToursPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl space-y-4 px-4 py-12 sm:px-6">
        <p className="text-sm uppercase tracking-[0.14em] text-secondary">Tours</p>
        <h1 className="text-4xl font-semibold">Find the right Costa Rica experience</h1>
        <p className="max-w-3xl text-sm leading-7 text-body-muted">
          Compare trusted local tours with clear details on duration, effort,
          pricing, and guest feedback.
        </p>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-5 px-4 sm:px-6">
        <TourFilters categories={categories} />
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">
              {tours.length} tours available
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.slice(0, 4).map((category) => (
                <Badge key={category.id} variant="outline">
                  {category.name}
                </Badge>
              ))}
            </div>
          </div>
          <Button variant="outline" size="sm" className="inline-flex items-center gap-1.5">
            <ArrowUpDown className="size-4" />
            Sort: Recommended
          </Button>
        </div>
        <TourGrid tours={tours} />
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-4 px-4 pb-8 pt-12 sm:px-6">
        <div className="space-y-1">
          <p className="text-sm uppercase tracking-[0.14em] text-secondary">
            UI States Preview
          </p>
          <h2 className="text-2xl font-semibold">Future browse states</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <EmptyState
            title="No tours match these filters"
            description="Try clearing one or more filters to see more Costa Rica experiences."
            actionLabel="Clear filters"
            actionHref="/tours"
          />
          <LoadingState
            title="Loading tours"
            description="Checking the latest availability and featured routes."
          />
          <ErrorState
            title="Could not load tours"
            description="We could not fetch this list right now. Please try again or contact us directly."
            actionLabel="Contact support"
            actionHref="/contact"
          />
        </div>
      </section>
    </PublicShell>
  );
}
