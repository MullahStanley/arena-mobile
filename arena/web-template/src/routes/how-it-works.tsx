import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { MeshDiagram } from "@/components/site/MeshDiagram";
import { CtaBand } from "@/components/site/CtaBand";
import { BackupOverview } from "@/components/site/BackupOverview";
import { ResidentBenefits } from "@/components/site/ResidentBenefits";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — ARENA Shared Backup & KPLC Standby" },
      {
        name: "description",
        content:
          "Discover ARENA’s lithium battery, hybrid inverter and router in every home, selective rooftop and carport solar, shared HVDC backup and automatic KPLC standby bypass.",
      },
      { property: "og:title", content: "How ARENA System Leasing & Sharing Work" },
      {
        property: "og:description",
        content: "A parallel hybrid shared backup network for critical loads, alongside KPLC. Fixed equipment leases, solar host rebates and Vacation Mode discounts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorks,
});

const STEPS = [
  { n: "01", title: "Dedicated home hardware", text: "Every participating home receives a lithium battery, hybrid inverter and Energy Router for lighting, Wi-Fi, fridge, TV, security and home office." },
  { n: "02", title: "Selective solar", text: "Panels go on viable rooftops and carports, charging host batteries and neighbouring home batteries. Not every home needs panels." },
  { n: "03", title: "Shared underground DC link", text: "An underground HVDC backup link connects home systems for energy sharing and capacity balancing across the estate." },
  { n: "04", title: "KPLC stays alongside", text: "Heavy appliances stay on the existing KPLC meter. Critical loads automatically use local battery / solar, shared HVDC, then KPLC standby bypass, with zero back-feed." },
];

const MODEL = [
  { k: "KES 0", title: "Upfront", text: "No deposit and no installation fee. We finance, build and maintain the system." },
  { k: "~−29%", title: "Monthly system lease", text: "A fixed monthly equipment lease fee approximately 29% below baseline KPLC, before lease credits. Separate KPLC charges still apply." },
  { k: "≤ 9 yrs", title: "Then it's yours", text: "At the end of the agreed lease term of up to nine years, ownership of your home's on-site hardware transfers to you." },
];

function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={<>A <span className="text-accent">shared backup</span> network, alongside KPLC</>}
        intro="ARENA builds and maintains a parallel hybrid backup network for your estate’s critical home loads. Keep your KPLC meter for heavy appliances and standby bypass, while equipment leasing gives you a path to owning your on-site hardware."
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <ol className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="flex flex-col bg-background p-8">
                <span className="font-display text-6xl font-extrabold text-primary [-webkit-text-stroke:1px_var(--ink)]">{s.n}</span>
                <h3 className="mt-8 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BackupOverview />

      <section className="bg-ink text-ink-foreground grid-lines">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="eyebrow text-primary">Energy coordination</p>
          <h2 className="mt-4 max-w-3xl text-5xl font-bold sm:text-6xl">Share when you have more. Receive when you need more.</h2>
          <div className="mt-12"><MeshDiagram /></div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="border border-ink-border p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">↑ Sharing surplus</p>
              <h3 className="mt-3 text-3xl font-bold">Your surplus supports neighbours</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Panels on viable roofs and carports charge local batteries and neighbouring batteries
                through the underground DC link. Solar hosts receive automatic monthly lease credits.
              </p>
            </div>
            <div className="border border-ink-border p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">↓ Receiving shared energy</p>
              <h3 className="mt-3 text-3xl font-bold">Your neighbours support you</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                The shared HVDC backup link balances available neighbourhood capacity. Vacation Mode
                makes idle batteries available while residents are away, with automatic lease rebates.
                KPLC standby backup is the third failover tier, with zero back-feed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="eyebrow">Lease-to-own model</p>
          <h2 className="mt-4 max-w-3xl text-5xl font-bold sm:text-6xl">Zero upfront. Lease the system. Own it.</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {MODEL.map((m) => (
              <div key={m.title} className="border border-ink bg-card p-8 shadow-block">
                <p className="font-display text-5xl font-extrabold text-accent">{m.k}</p>
                <h3 className="mt-6 text-2xl font-bold">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ResidentBenefits />
      <CtaBand />
    </>
  );
}
