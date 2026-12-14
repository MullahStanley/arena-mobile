import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { FaqList } from "@/components/site/FaqList";
import { CtaBand } from "@/components/site/CtaBand";
import { Button } from "@/components/ui/button";
import { FAQS, FAQ_GROUPS, CONTACT } from "@/lib/site-content";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — ARENA Backup, Equipment Leases & Resident Credits" },
      {
        name: "description",
        content:
          "ARENA FAQs: lithium batteries, hybrid inverters, selective solar, KPLC standby backup, fixed equipment leases, host rebates, Vacation Mode and resident-only RFID EV charging.",
      },
      { property: "og:title", content: "ARENA FAQ — Lease-to-Own Solar & Sharing" },
      {
        property: "og:description",
        content:
          "Understand shared backup architecture, KPLC standby failover, fixed system leases, solar host credits, Vacation Mode discounts and resident-only EV charging.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json" as const,
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Questions, <span className="text-accent">answered</span></>}
        intro="Your questions about dedicated backup hardware, selective solar, KPLC standby backup, equipment leases, host rebates, Vacation Mode and resident-only RFID EV charging."
      />

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Browse by topic</p>
              <ul className="mt-5 space-y-1">
                {FAQ_GROUPS.map((g, i) => (
                  <li key={g}>
                    <a
                      href={`#faq-${i + 1}`}
                      className="flex items-baseline gap-3 border-b border-border py-3 font-display text-xl font-bold uppercase transition-colors hover:text-accent"
                    >
                      <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                      {g}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border border-ink bg-secondary p-6">
                <p className="font-display text-2xl font-bold uppercase">Still stuck?</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Send {CONTACT.person} a line and we'll answer in plain words.
                </p>
                <Button asChild variant="ink" size="xl" className="mt-5 w-full">
                  <Link to="/contact">Ask a question <ArrowUpRight /></Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-16 lg:col-span-8">
            {FAQ_GROUPS.map((g, i) => (
              <div key={g} id={`faq-${i + 1}`} className="scroll-mt-28">
                <div className="mb-6 flex items-baseline justify-between gap-4 border-b-2 border-ink pb-3">
                  <h2 className="text-4xl font-bold sm:text-5xl">{g}</h2>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {FAQS.filter((f) => f.group === g).length} questions
                  </span>
                </div>
                <FaqList items={FAQS.filter((f) => f.group === g)} idPrefix={`g${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
