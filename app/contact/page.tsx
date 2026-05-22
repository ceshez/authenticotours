import { Clock3, MessageCircle, Phone, ShieldCheck } from "lucide-react";

import { PublicShell } from "@/components/layout/public-shell";
import { ContactForm } from "@/components/public/contact-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/mock-data";

export default function ContactPage() {
  return (
    <PublicShell>
      <section className="mx-auto w-full max-w-6xl space-y-4 px-4 py-12 sm:px-6">
        <p className="text-sm uppercase tracking-[0.14em] text-secondary">Contact</p>
        <h1 className="text-4xl font-semibold">Speak directly with our local team</h1>
        <p className="max-w-3xl text-sm leading-7 text-body-muted">
          Share your travel dates, interests, and group details. We will help you
          choose the right Costa Rica experiences with clear guidance.
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-5 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />
        <div className="space-y-4">
          <article className="rounded-xl border border-strong bg-surface-secondary p-5">
            <Badge className="bg-primary text-primary-foreground">WhatsApp first</Badge>
            <h2 className="mt-3 text-xl font-semibold">Fastest response channel</h2>
            <p className="mt-2 text-sm leading-6 text-body-muted">
              Send your request on WhatsApp for quickest help with tour fit,
              transportation zones, and itinerary timing.
            </p>
            <Button className="mt-4 w-full bg-primary hover:bg-primary/90">
              <MessageCircle className="size-4" />
              Chat on WhatsApp
            </Button>
          </article>

          <article className="grid gap-3 rounded-xl border border-border bg-card p-5">
            <h3 className="text-lg font-semibold">Business info</h3>
            <p className="inline-flex items-center gap-2 text-sm text-body-muted">
              <Phone className="size-4 text-secondary" />
              +506 2400 8899
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-body-muted">
              <Clock3 className="size-4 text-secondary" />
              Mon-Sat 7:00 AM - 7:00 PM (Costa Rica)
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-body-muted">
              <ShieldCheck className="size-4 text-secondary" />
              Verified local operators and transparent confirmations
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-4 px-4 pt-12 sm:px-6">
        <h2 className="text-2xl font-semibold">FAQ preview</h2>
        <div className="grid gap-3">
          {faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-xl border border-border bg-card p-4"
            >
              <h3 className="font-medium">{faq.question}</h3>
              <p className="mt-1 text-sm leading-6 text-body-muted">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-8 pt-12 sm:px-6">
        <div className="rounded-xl border border-strong bg-surface-secondary p-6">
          <h2 className="text-xl font-semibold">Map placeholder</h2>
          <p className="mt-1 text-sm text-body-muted">
            Interactive map integration will be added in a later phase.
          </p>
          <div className="mt-4 min-h-64 rounded-lg border border-dashed border-strong bg-background" />
        </div>
      </section>
    </PublicShell>
  );
}
