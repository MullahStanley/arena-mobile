import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Zap, Coins, Home, ShieldCheck, Sun, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MeshDiagram } from "@/components/site/MeshDiagram";
import { SavingsCalculator } from "@/components/site/SavingsCalculator";
import { CtaBand } from "@/components/site/CtaBand";
import { FaqList } from "@/components/site/FaqList";
import { BackupOverview } from "@/components/site/BackupOverview";
import { ResidentBenefits } from "@/components/site/ResidentBenefits";
import { FAQS } from "@/lib/site-content";
import estate from "@/assets/gated-estate.jpg";
import install from "@/assets/rooftop-install.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ARENA — Shared Backup Energy-as-a-Service" },
      {
        name: "description",
        content:
          "ARENA shared backup for gated communities: battery, inverter and router in every participating home, selective solar, KPLC standby backup and zero-upfront equipment leasing.",
      },
      { property: "og:title", content: "ARENA — Shared Backup Energy-as-a-Service" },
      {
        property: "og:description",
        content: "Dedicated home backup alongside KPLC. Fixed lease-to-own fees approximately 29% below baseline KPLC, with solar host rebates and Vacation Mode discounts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PILLARS = [
  { to: "/how-it-works", title: "Shared backup network", text: "A lithium battery, hybrid inverter and router in every participating home. Solar on viable roofs and carports." },
  { to: "/energy-router", title: "Energy router", text: "Our device in each home tracks system performance and coordinates energy sharing automatically." },
  { to: "/how-it-works", title: "Lease to own", text: "Zero upfront. Lease a system we build and maintain for up to 9 years — then it is yours." },
] as const;

const BENEFITS = [
  { icon: Zap, title: "Three-tier backup", text: "Critical loads use local battery / solar first, the shared HVDC link next, then KPLC standby backup. Heavy appliances stay on KPLC." },
  { icon: Coins, title: "Fixed equipment lease", text: "A fixed monthly system lease fee approximately 29% below your baseline KPLC bill. Your KPLC account remains separate." },
  { icon: Home, title: "Share with neighbours", text: "Available solar and battery capacity is shared through an underground HVDC link. The router coordinates capacity balancing." },
  { icon: ShieldCheck, title: "Own it in 9 years", text: "Lease-to-own payments for up to 9 years, then ownership of your home's on-site hardware transfers to you." },
  { icon: Network, title: "Built & maintained", text: "ARENA builds and maintains your backup equipment throughout the lease term, while the router tracks performance." },
  { icon: Sun, title: "Built for estates", text: "Designed for urban gated communities, working with management committees and developers." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border grid-lines-light">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-10 bg-accent" /> ARENA · Energy-as-a-Service
            </p>
            <h1 className="mt-6 text-6xl font-extrabold sm:text-7xl lg:text-[6.5rem] animate-rise-in">
              ARENA backup. <span className="text-accent">Lease</span> to own.
            </h1>
            <p className="mt-8 max-w-xl border-l-2 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">
              Dedicated home backup, built and maintained by ARENA. A battery, hybrid inverter and
              Energy Router in every participating home, with shared solar and KPLC standby backup.
              Zero-upfront lease-to-own, at a fixed fee approximately 29% below your baseline KPLC bill.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="ink" size="xl">
                <Link to="/contact">Book a site visit <ArrowUpRight className="text-primary" /></Link>
              </Button>
              <Button asChild variant="frame" size="xl">
                <Link to="/how-it-works">How it works</Link>
              </Button>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden border border-ink">
              <img src={estate} alt="Illustrative aerial view of a solar-equipped gated community" className="absolute inset-0 h-full w-full object-cover" width={1672} height={941} />
              <div className="absolute inset-0 bg-ink-fade" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-ink-foreground">
                <p className="eyebrow text-primary">Shared backup network</p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-foreground/90">
                  Dedicated home batteries. Selective solar. Energy sharing alongside KPLC.
                </p>
              </div>
            </div>
            <div className="absolute -left-4 -top-4 hidden bg-primary px-5 py-4 shadow-block sm:block">
              <p className="font-display text-5xl font-extrabold leading-none text-primary-foreground">~−29%</p>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-primary-foreground">lease vs baseline KPLC</p>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-4 px-5 pb-16 md:grid-cols-3 lg:px-8">
          {PILLARS.map((p) => (
            <Link key={p.title} to={p.to} className="group flex items-start justify-between gap-4 bg-primary p-6 transition-colors hover:bg-ink">
              <div>
                <h3 className="text-2xl font-bold text-primary-foreground group-hover:text-primary">{p.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/80 group-hover:text-ink-muted">{p.text}</p>
              </div>
              <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-primary-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl divide-y divide-border px-5 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {[
            { k: "~29%", v: "lower fixed system lease fee versus your baseline KPLC bill; KPLC remains separate" },
            { k: "KES 0", v: "upfront cost for your equipment lease" },
            { k: "9 yrs", v: "maximum lease term before the system is yours" },
          ].map((s) => (
            <div key={s.k} className="px-2 py-12 md:px-8">
              <p className="font-display text-7xl font-extrabold text-foreground">{s.k}</p>
              <p className="mt-2 max-w-[16rem] text-sm text-muted-foreground">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mesh explainer */}
      <section className="bg-ink text-ink-foreground grid-lines">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-4">
            <p className="eyebrow text-primary">The solar mesh network</p>
            <h2 className="mt-4 text-5xl font-bold sm:text-6xl">Backup shared by neighbours</h2>
            <p className="mt-6 leading-relaxed text-ink-muted">
              Every participating home has a lithium battery, hybrid inverter and Energy Router.
              Solar panels on viable roofs and carports charge both host and neighbouring batteries
              through an underground DC link. Heavy appliances stay on KPLC; critical loads have
              local backup, shared HVDC backup and KPLC standby bypass, with zero back-feed.
            </p>
            <Button asChild variant="lime" size="xl" className="mt-8">
              <Link to="/how-it-works">Step by step <ArrowRight /></Link>
            </Button>
          </div>
          <div className="lg:col-span-8">
            <MeshDiagram />
          </div>
        </div>
      </section>

      <BackupOverview />
      <ResidentBenefits />

      {/* Benefits */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="eyebrow">Benefits</p>
          <h2 className="mt-4 max-w-3xl text-5xl font-bold sm:text-6xl">
            A smarter way to back up <span className="text-accent">gated communities</span>
          </h2>
          <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <div key={b.title} className="group bg-background p-8 transition-colors hover:bg-secondary">
                <b.icon className="h-7 w-7 text-accent" />
                <h3 className="mt-6 text-2xl font-bold">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <div className="overflow-hidden border border-ink">
              <img src={install} alt="Technicians installing solar panels on a townhouse roof in a gated estate" className="aspect-[4/3] w-full object-cover" loading="lazy" width={1448} height={1086} />
            </div>
            <blockquote className="mt-8 border-l-2 border-primary pl-5">
              <p className="font-display text-3xl font-bold uppercase leading-tight">
                "Your system. Your path to ownership. A community sharing the sun."
              </p>
            </blockquote>
          </div>
          <div>
            <p className="eyebrow">What could you save?</p>
            <h2 className="mt-4 text-5xl font-bold sm:text-6xl">Run your numbers</h2>
            <p className="mt-6 mb-10 text-muted-foreground">
              Estimate a fixed monthly system lease fee approximately 29% below your baseline KPLC bill, before host rebates or Vacation Mode discounts. Your separate KPLC charges for heavy appliances and standby use still apply.
            </p>
            <SavingsCalculator />
          </div>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-4 text-5xl font-bold sm:text-6xl">
              Questions, <span className="text-accent">answered</span>
            </h2>
            <p className="mt-6 text-muted-foreground">
              What homeowners and management committees ask us first, in plain words.
            </p>
            <Button asChild variant="frame" size="xl" className="mt-8">
              <Link to="/faq">All questions <ArrowUpRight /></Link>
            </Button>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={FAQS.filter((f) => f.featured)} idPrefix="home" />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
