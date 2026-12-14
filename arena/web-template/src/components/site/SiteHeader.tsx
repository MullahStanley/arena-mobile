import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/site-content";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/energy-router", label: "Energy router" },
  { to: "/about", label: "About us" },
  { to: "/faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-5 lg:gap-9 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="border-b-2 border-transparent py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:border-primary data-[status=active]:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button asChild variant="frame">
            <Link to="/contact">
              Contact us <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <Button asChild variant="ghost" size="icon" title="Chat with ARENA on WhatsApp"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp contact"><MessageCircle /></a></Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 pb-6 md:hidden">
          {[...NAV, { to: "/contact", label: "Contact us" } as const].map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-4 font-display text-2xl font-bold uppercase"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
