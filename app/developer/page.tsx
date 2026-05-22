import { Card, CardContent } from "@/components/ui/card";
import { developerStats } from "@/lib/mock-data";

export default function DeveloperPage() {
  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-3xl font-semibold">Developer overview</h1>
        <p className="text-sm text-[#55666f]">
          Technical preview for controlled content and site settings.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {developerStats.map((stat) => (
          <Card key={stat.label} className="border border-[#d3dde2] bg-[#f7fafb]">
            <CardContent className="space-y-1 pt-4">
              <p className="font-mono text-xs uppercase tracking-wide text-[#3e5961]">
                {stat.label}
              </p>
              <p className="text-3xl font-semibold text-foreground">{stat.value}</p>
              <p className="text-xs text-[#55666f]">{stat.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
