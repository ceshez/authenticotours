import { Star } from "lucide-react";

import type { Review } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="border border-border bg-card py-0">
      <CardContent className="space-y-4 px-4 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`size-4 ${
                  index < review.rating
                    ? "fill-amber-400 text-amber-500"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-body-muted">{review.date}</p>
        </div>
        <p className="text-sm leading-6 text-body-muted">{review.text}</p>
        <div className="border-t border-border pt-3">
          <p className="text-sm font-medium text-foreground">{review.reviewer}</p>
          <p className="text-xs text-body-muted">{review.tripType}</p>
        </div>
      </CardContent>
    </Card>
  );
}
