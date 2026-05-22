import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const footerLinks = [
  { href: "/tours", label: "Tours" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export function PublicFooter() {
  return (
    <footer className="mt-20 border-t border-strong bg-surface-secondary">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="font-heading text-lg font-semibold">Authenticotours</p>
          <p className="max-w-xs text-sm text-body-muted">
            Local Costa Rican guides helping travelers book authentic
            experiences with confidence.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">Explore</p>
          <ul className="space-y-2 text-sm text-body-muted">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link className="hover:text-foreground" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">Contact</p>
          <ul className="space-y-2 text-sm text-body-muted">
            <li className="inline-flex items-center gap-2">
              <MessageCircle className="size-4 text-primary" />
              WhatsApp +506 6000 1122
            </li>
            <li className="inline-flex items-center gap-2">
              <Phone className="size-4 text-primary" />
              +506 2400 8899
            </li>
            <li className="inline-flex items-center gap-2">
              <Mail className="size-4 text-primary" />
              hello@authenticotours.cr
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">Local Office</p>
          <p className="inline-flex items-start gap-2 text-sm text-body-muted">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            Avenida Central, La Fortuna, Costa Rica
          </p>
          <p className="text-xs text-body-muted">
            Monday to Saturday, 7:00 AM - 7:00 PM
          </p>
        </div>
      </div>
    </footer>
  );
}
