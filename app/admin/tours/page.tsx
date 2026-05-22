import { EmptyState } from "@/components/states/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { tours } from "@/lib/mock-data";

export default function AdminToursPage() {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Manage tours</h1>
          <p className="text-sm text-body-muted">
            Static table preview for future CRUD workflows.
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">Add new tour</Button>
      </div>

      <div className="rounded-xl border border-border bg-card p-3">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tour</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price from</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tours.slice(0, 5).map((tour, index) => (
              <TableRow key={tour.id}>
                <TableCell>
                  <p className="font-medium">{tour.title}</p>
                  <p className="text-xs text-body-muted">{tour.location}</p>
                </TableCell>
                <TableCell>{tour.category}</TableCell>
                <TableCell>${tour.priceFrom}</TableCell>
                <TableCell>{tour.rating.toFixed(1)}</TableCell>
                <TableCell>
                  <Badge variant={index % 2 === 0 ? "outline" : "default"}>
                    {index % 2 === 0 ? "Published" : "Draft"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <EmptyState
        title="No archived tours"
        description="Archived content previews will appear here with restore controls."
      />
    </section>
  );
}
