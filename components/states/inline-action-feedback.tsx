import { CircleAlert, CircleCheck } from "lucide-react";

import { cn } from "@/lib/utils";

export function InlineActionFeedback({
  tone,
  message,
}: {
  tone: "success" | "error" | "info";
  message: string;
}) {
  const isSuccess = tone === "success";
  const isError = tone === "error";

  return (
    <p
      className={cn(
        "inline-flex w-full items-start gap-2 rounded-md border px-3 py-2 text-sm",
        isSuccess && "border-[#2f7a59]/25 bg-[#2f7a59]/10 text-[#245f46]",
        isError && "border-[#b6534e]/25 bg-[#b6534e]/10 text-[#8b3e3a]",
        tone === "info" && "border-border bg-muted/60 text-body-muted"
      )}
      role={isError ? "alert" : "status"}
    >
      {isError ? <CircleAlert className="mt-0.5 size-4 shrink-0" /> : null}
      {isSuccess ? <CircleCheck className="mt-0.5 size-4 shrink-0" /> : null}
      {!isSuccess && !isError ? <CircleAlert className="mt-0.5 size-4 shrink-0" /> : null}
      <span>{message}</span>
    </p>
  );
}
