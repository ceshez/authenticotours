import Link from "next/link";
import { Clock3, Heart, MapPin, Star, Tag } from "lucide-react";

import type { Tour } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <Card className="overflow-hidden border border-border bg-card py-0">
      <div className="relative aspect-[4/3]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${tour.image})` }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-foreground/35 via-transparent to-transparent" />
        <Badge className="absolute left-3 top-3 bg-secondary text-secondary-foreground">
          {tour.category}
        </Badge>
        <button
          type="button"
          aria-label={`Favorite ${tour.title}`}
          className="absolute right-3 top-3 rounded-full border border-white/40 bg-white/20 p-2 text-white backdrop-blur hover:bg-white/30"
        >
          <Heart className="size-4" />
        </button>
      </div>
      <CardContent className="space-y-4 px-4 py-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold leading-snug">{tour.title}</h3>
          <p className="inline-flex items-center gap-1.5 text-sm text-body-muted">
            <MapPin className="size-4 text-secondary" />
            {tour.location}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm text-body-muted">
          <p className="inline-flex items-center gap-1.5">
            <Clock3 className="size-4 text-secondary" />
            {tour.duration}
          </p>
          <p className="inline-flex items-center gap-1.5">
            <Tag className="size-4 text-accent" />
            From ${tour.priceFrom}
          </p>
          <p className="col-span-2 inline-flex items-center gap-1.5">
            <Star className="size-4 fill-amber-400 text-amber-500" />
            {tour.rating.toFixed(1)} ({tour.reviewCount} reviews)
          </p>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-body-muted">
          {tour.shortDescription}
        </p>
        <div className="flex flex-wrap gap-2">
          {tour.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <Button asChild className="w-full bg-primary hover:bg-primary/90">
          <Link href={`/tours/${tour.slug}`}>View tour</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
