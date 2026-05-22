import Link from "next/link";
import { Inbox } from "lucide-react";

import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-strong bg-card px-5 py-8 text-center">
      <div className="mx-auto flex max-w-md flex-col items-center gap-3">
        <div className="rounded-full bg-surface-secondary p-3">
          <Inbox className="size-5 text-secondary" />
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm leading-6 text-body-muted">{description}</p>
        {actionLabel && actionHref ? (
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href={actionHref}>{actionLabel}</Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
