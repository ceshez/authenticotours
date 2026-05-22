import { LoaderCircle } from "lucide-react";

export function LoadingState({
  title = "Loading content",
  description = "Preparing this section preview.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5">
      <div className="inline-flex items-center gap-2 text-sm text-body-muted">
        <LoaderCircle className="size-4 animate-spin text-secondary" />
        {title}
      </div>
      <p className="text-sm text-body-muted">{description}</p>
      <div className="space-y-2">
        <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-3 w-full animate-pulse rounded bg-muted" />
        <div className="h-3 w-3/4 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
