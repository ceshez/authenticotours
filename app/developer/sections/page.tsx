import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function DeveloperSectionsPage() {
  const sections = [
    { name: "home.hero", fields: 7, status: "Published" },
    { name: "home.featuredTours", fields: 6, status: "Draft" },
    { name: "tours.filters", fields: 5, status: "Published" },
    { name: "contact.faq", fields: 4, status: "Published" },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-3xl font-semibold">Section management</h1>
        <p className="text-sm text-[#55666f]">
          Structured CMS-style section controls (no raw HTML editing).
        </p>
      </div>

      <div className="grid gap-3">
        {sections.map((section) => (
          <Card key={section.name} className="border border-[#d3dde2] bg-[#f7fafb]">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-4">
              <div>
                <p className="font-mono text-sm text-foreground">{section.name}</p>
                <p className="text-xs text-[#55666f]">
                  {section.fields} controlled fields
                </p>
              </div>
              <Badge variant={section.status === "Published" ? "outline" : "default"}>
                {section.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
