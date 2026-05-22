"use client";

import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { type VariantProps } from "class-variance-authority";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;

type SubmitButtonProps = {
  idleLabel: string;
  pendingLabel: string;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
};

export function SubmitButton({
  idleLabel,
  pendingLabel,
  className,
  variant = "default",
  size = "default",
  disabled = false,
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant={variant}
      size={size}
      className={cn(className)}
      disabled={pending || disabled}
      aria-busy={pending}
    >
      <span className="grid place-items-center">
        <span
          className={cn(
            "col-start-1 row-start-1 inline-flex items-center justify-center gap-2",
            pending ? "visible" : "invisible"
          )}
        >
          <Loader2 className="size-4 animate-spin" />
          {pendingLabel}
        </span>
        <span
          className={cn(
            "col-start-1 row-start-1 inline-flex items-center justify-center gap-2",
            pending ? "invisible" : "visible"
          )}
        >
          {idleLabel}
        </span>
      </span>
    </Button>
  );
}
