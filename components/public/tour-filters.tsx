import { SlidersHorizontal } from "lucide-react";

import type { Category } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function TourFilters({ categories }: { categories: Category[] }) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
          <SlidersHorizontal className="size-4 text-secondary" />
          Filters
        </div>
        <Button variant="ghost" size="sm">
          Clear all
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button key={category.id} variant="outline" size="sm">
            {category.name}
          </Button>
        ))}
        <Badge className="bg-primary text-primary-foreground">Easy</Badge>
        <Badge variant="outline">4+ stars</Badge>
        <Badge variant="outline">From $70</Badge>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-background px-3 py-2 text-sm">
          Category: Any
        </div>
        <div className="rounded-lg border border-border bg-background px-3 py-2 text-sm">
          Duration: Any
        </div>
        <div className="rounded-lg border border-border bg-background px-3 py-2 text-sm">
          Price: Any
        </div>
        <div className="rounded-lg border border-border bg-background px-3 py-2 text-sm">
          Rating: 4.0+
        </div>
      </div>
    </section>
  );
}
