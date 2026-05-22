import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DashboardCardProps = {
  label: string;
  value: string;
  trend?: string;
};

export function DashboardCard({ label, value, trend }: DashboardCardProps) {
  return (
    <Card className="border border-border bg-card">
      <CardHeader className="pb-0">
        <CardTitle className="text-sm font-medium text-body-muted">{label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="text-3xl font-semibold leading-none text-foreground">{value}</p>
        {trend ? <p className="text-xs text-body-muted">{trend}</p> : null}
      </CardContent>
    </Card>
  );
}
