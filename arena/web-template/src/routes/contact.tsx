import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CONTACT, WHATSAPP_URL } from "@/lib/site-content";
import { EstateEnquiryForm } from "@/components/site/EstateEnquiryForm";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ARENA — Book a Site Visit for Your Estate" },
      {
        name: "description",
        content:
          "Request an ARENA site visit for your gated estate or contact us by email, phone and WhatsApp about maintained, lease-to-own shared backup alongside KPLC.",
      },
      { property: "og:title", content: "Contact ARENA" },
      {
        property: "og:description",
        content: "Bring ARENA's lease-to-own Energy-as-a-Service model to your gated community. Book a site visit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const items = [
    { icon: Mail, label: "Email us", value: CONTACT.email, href: `mailto:${CONTACT.email}?subject=Shared%20backup%20network%20for%20our%20estate` },
    { icon: Phone, label: "Call us", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let's power <span className="text-accent">your estate</span></>}
        intro="Discuss dedicated home backup alongside KPLC, viable rooftop and carport solar, fixed equipment leases, host rebates, Vacation Mode discounts and optional resident-only RFID EV charging for your estate."
      />
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:px-8">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="mt-4 text-5xl font-bold">Request a<br />site visit</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">Tell us where your estate is and who to contact. We’ll review the request before arranging a visit with your management committee or developer.</p>
            <div className="mt-7 flex flex-wrap gap-3"><Button asChild variant="lime"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle /> Chat on WhatsApp</a></Button></div>
            <div className="mt-10 border-t border-border pt-6"><h3 className="text-3xl font-bold">Know your estate’s needs?</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Share rooftop, carport and critical-load details for a more complete site assessment.</p><Button asChild variant="frame" className="mt-5"><Link to="/estate-check">Check estate suitability <ArrowUpRight /></Link></Button></div>
          </div>
          <EstateEnquiryForm requestType="site_visit" />
        </div>
      </section>
      <section>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-3 lg:px-8 lg:py-24">
          {items.map((i) => (
            <a key={i.label} href={i.href} className="group flex flex-col justify-between border border-ink bg-card p-8 shadow-block transition-colors hover:bg-primary">
              <div className="flex items-center justify-between">
                <i.icon className="h-7 w-7 text-accent group-hover:text-primary-foreground" />
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <div className="mt-16">
                <p className="eyebrow group-hover:text-primary-foreground">{i.label}</p>
                <p className="mt-2 break-all font-display text-3xl font-bold uppercase">{i.value}</p>
              </div>
            </a>
          ))}
          <div className="flex flex-col justify-between bg-ink p-8 text-ink-foreground grid-lines">
            <MapPin className="h-7 w-7 text-primary" />
            <div className="mt-16">
              <p className="eyebrow text-primary">Based in</p>
              <p className="mt-2 font-display text-3xl font-bold uppercase">{CONTACT.location}</p>
              <p className="mt-3 text-sm text-ink-muted">Ask for {CONTACT.person}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
