import Link from "next/link";
import { MessageCircle, PhoneCall } from "lucide-react";

import { Button } from "@/components/ui/button";

type CTASectionProps = {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  title,
  description,
  primaryLabel = "Contact our local team",
  primaryHref = "/contact",
  secondaryLabel = "Browse tours",
  secondaryHref = "/tours",
}: CTASectionProps) {
  return (
    <section className="rounded-xl border border-strong bg-surface-secondary px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">{title}</h2>
          <p className="max-w-2xl text-sm leading-6 text-body-muted">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href={primaryHref} className="inline-flex items-center gap-1.5">
              <MessageCircle className="size-4" />
              {primaryLabel}
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href={secondaryHref} className="inline-flex items-center gap-1.5">
              <PhoneCall className="size-4" />
              {secondaryLabel}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
