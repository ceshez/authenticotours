import Link from "next/link";
import { TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

type ErrorStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
};

export function ErrorState({
  title,
  description,
  actionLabel = "Try another section",
  actionHref = "/contact",
}: ErrorStateProps) {
  return (
    <div className="rounded-xl border border-[#e2c2bf] bg-[#fff8f7] px-5 py-7">
      <div className="flex items-start gap-3">
        <div className="rounded-full bg-[#f6ddd9] p-2">
          <TriangleAlert className="size-4 text-destructive" />
        </div>
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          <p className="text-sm leading-6 text-body-muted">{description}</p>
          <Button asChild variant="outline" size="sm">
            <Link href={actionHref}>{actionLabel}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
