import { Link } from "@tanstack/react-router";
import { Linkedin, Twitter, Youtube, Instagram } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT, SOCIALS, NEWSLETTER_REMOVAL_URL } from "@/lib/site-content";
import { NewsletterSignup } from "./NewsletterSignup";

const SOCIAL_ICONS = { LinkedIn: Linkedin, Twitter, YouTube: Youtube, Instagram } as const;

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <NewsletterSignup />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted">
            Africa Renewables Advancement Ltd is an Energy-as-a-Service company. We build and
            maintain shared backup networks alongside KPLC: dedicated home batteries, selective solar
            and fixed equipment leases approximately 29% below baseline KPLC. Host rebates and
            Vacation Mode discounts reduce your lease; your KPLC account stays separate.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/how-it-works" className="hover:text-primary">How it works</Link></li>
            <li><Link to="/energy-router" className="hover:text-primary">Energy router</Link></li>
            <li><Link to="/about" className="hover:text-primary">About us</Link></li>
            <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link to="/estate-check" className="hover:text-primary">Estate suitability</Link></li>
            <li><Link to="/express-interest" className="hover:text-primary">Express interest</Link></li>
            <li><Link to="/privacy" className="hover:text-primary">Privacy policy</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Reach us</p>
          <ul className="space-y-3 text-sm">
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-primary">{CONTACT.email}</a></li>
            <li><a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="hover:text-primary">{CONTACT.phone}</a></li>
            <li className="text-ink-muted">{CONTACT.person}</li>
            <li className="text-ink-muted">{CONTACT.location}</li>
          </ul>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.name];
              const className =
                "flex h-9 w-9 items-center justify-center border border-ink-border text-ink-muted transition-colors hover:border-primary hover:text-primary";
              return s.href ? (
                <a key={s.name} href={s.href} aria-label={`ARENA on ${s.name}`} className={className}>
                  <Icon className="h-4 w-4" />
                </a>
              ) : (
                <span key={s.name} aria-label={`ARENA on ${s.name} (coming soon)`} className={className}>
                  <Icon className="h-4 w-4" />
                </span>
              );
            })}
          </div>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-6 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted sm:flex-row lg:px-8">
          <span>© {new Date().getFullYear()} Africa Renewables Advancement Ltd</span>
          <a href={NEWSLETTER_REMOVAL_URL} className="hover:text-primary">Request newsletter removal</a>
        </div>
      </div>
    </footer>
  );
}
