import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function DeveloperSiteConfigPage() {
  const configGroups = [
    {
      key: "site.brand",
      value: "Authenticotours",
      note: "Public brand labels and core identity strings",
    },
    {
      key: "site.navigation",
      value: "6 routes",
      note: "Primary navigation and footer links",
    },
    {
      key: "seo.defaults",
      value: "Configured",
      note: "Title template, description, social image fallback",
    },
    {
      key: "feature.flags",
      value: "3 active",
      note: "Gated previews for account and admin enhancements",
    },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-3xl font-semibold">Site config preview</h1>
        <p className="text-sm text-[#55666f]">
          Technical cards for structured configuration groups and metadata controls.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {configGroups.map((group) => (
          <Card key={group.key} className="border border-[#d3dde2] bg-[#f7fafb]">
            <CardContent className="space-y-2 pt-4">
              <p className="font-mono text-xs uppercase tracking-wide text-[#3e5961]">
                {group.key}
              </p>
              <p className="text-xl font-semibold">{group.value}</p>
              <p className="text-sm text-[#55666f]">{group.note}</p>
              <Badge variant="outline" className="font-mono text-[10px]">
                controlled field group
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
