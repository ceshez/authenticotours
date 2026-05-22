import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  return (
    <form className="space-y-4 rounded-xl border border-border bg-card p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Your full name" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@email.com" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="phone">WhatsApp number</Label>
          <Input id="phone" placeholder="+506..." />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="travelers">Travelers</Label>
          <Input id="travelers" placeholder="2 adults, 1 child" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">How can we help?</Label>
        <Textarea
          id="message"
          rows={5}
          placeholder="Tell us dates, areas you will visit, and the type of experience you want."
        />
        <p className="text-xs text-body-muted">
          We typically reply within 30 minutes during business hours.
        </p>
      </div>
      <Button type="button" className="bg-primary hover:bg-primary/90">
        Send inquiry
      </Button>
    </form>
  );
}
