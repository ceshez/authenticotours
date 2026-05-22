"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type PasswordInputProps = React.ComponentProps<typeof Input> & {
  label: string;
  error?: string;
  showAriaLabel: string;
  hideAriaLabel: string;
};

export function PasswordInput({
  id,
  name,
  label,
  error,
  showAriaLabel,
  hideAriaLabel,
  className,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          aria-invalid={Boolean(error)}
          className={cn("pr-9", className)}
          {...props}
        />
        <button
          type="button"
          aria-label={visible ? hideAriaLabel : showAriaLabel}
          onClick={() => setVisible((current) => !current)}
          className="absolute inset-y-0 right-0 inline-flex items-center justify-center rounded-r-lg px-2 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
