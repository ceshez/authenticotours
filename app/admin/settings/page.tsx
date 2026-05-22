import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AdminSettingsPage() {
  return (
    <section className="space-y-5">
      <div>
        <h1 className="text-3xl font-semibold">Business settings</h1>
        <p className="text-sm text-body-muted">
          Structured settings preview for profile and contact details.
        </p>
      </div>

      <Card className="border border-border bg-card">
        <CardContent className="grid gap-4 pt-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="businessName">Business name</Label>
            <Input id="businessName" defaultValue="Authenticotours" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="supportEmail">Support email</Label>
            <Input id="supportEmail" defaultValue="hello@authenticotours.cr" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="supportPhone">Support phone</Label>
            <Input id="supportPhone" defaultValue="+506 2400 8899" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="responseTarget">Response target</Label>
            <Input id="responseTarget" defaultValue="Under 30 minutes" />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="businessSummary">Business summary</Label>
            <Textarea
              id="businessSummary"
              rows={4}
              defaultValue="Local Costa Rican tour specialists focused on trusted guidance and premium service clarity."
            />
          </div>
          <div className="sm:col-span-2">
            <Button className="bg-primary hover:bg-primary/90">Save settings</Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
