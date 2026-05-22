import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  children,
}: PlaceholderPageProps) {
  return (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="space-y-4">
          <Badge variant="outline" className="w-fit">
            {eyebrow}
          </Badge>
          <div className="max-w-3xl space-y-3">
            <h1 className="text-3xl font-semibold tracking-normal sm:text-4xl">
              {title}
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Phase 1 placeholder</CardTitle>
            <CardDescription>
              This route is wired for navigation and future implementation.
            </CardDescription>
          </CardHeader>
          <CardContent>{children}</CardContent>
        </Card>
      </section>
    </main>
  );
}
