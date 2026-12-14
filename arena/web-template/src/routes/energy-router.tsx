import { createFileRoute } from "@tanstack/react-router";
import { Gauge, ArrowLeftRight, Activity, Cpu, Plane, CreditCard } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { BackupOverview } from "@/components/site/BackupOverview";
import { ResidentBenefits } from "@/components/site/ResidentBenefits";
import router from "@/assets/arena-router.jpg";

export const Route = createFileRoute("/energy-router")({
  head: () => ({
    meta: [
      { title: "The ARENA Energy Router — Backup & Capacity Balancing" },
      {
        name: "description",
        content:
          "The ARENA Energy Router tracks system performance & coordinates sharing, three-tier backup, Vacation Mode lease credits and resident-only RFID EV access.",
      },
      { property: "og:title", content: "The ARENA Energy Router" },
      {
        property: "og:description",
        content: "Installed alongside a lithium battery and hybrid inverter in every participating home. Shared HVDC capacity and KPLC standby backup, with zero back-feed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnergyRouter,
});

const FEATURES = [
  { icon: Gauge, title: "Automatic backup priority", text: "Coordinates local battery / solar, the shared neighbourhood HVDC link, then KPLC standby bypass for critical loads." },
  { icon: ArrowLeftRight, title: "Neighbour-to-neighbour sharing", text: "Coordinates solar and idle battery capacity through the shared underground DC link for surplus sharing and capacity balancing." },
  { icon: Activity, title: "System monitoring", text: "Tracks system performance & coordinates sharing to support ARENA’s maintenance of your leased battery, inverter and router." },
  { icon: Plane, title: "Vacation Mode", text: "Makes idle battery capacity available to neighbours while you are away, with automatic monthly lease rebates." },
  { icon: CreditCard, title: "Resident RFID access", text: "Optional central DC EV charging is resident-only, accessed by an RFID card linked to the resident’s monthly lease account." },
  { icon: Cpu, title: "Estate coordination", text: "Works alongside existing KPLC meters: heavy appliances stay on KPLC, with zero back-feed from the shared backup network." },
];

function EnergyRouter() {
  return (
    <>
      <PageHero
        eyebrow="Our product"
        title={<>The <span className="text-accent">energy router</span></>}
        intro="Installed alongside a dedicated lithium battery and hybrid inverter in every participating home, the Energy Router tracks system performance & coordinates sharing. Its algorithms manage critical-load backup, capacity balancing and Vacation Mode within the shared backup network."
      />
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="relative">
            <div className="overflow-hidden border border-ink shadow-block">
              <img src={router} alt="ARENA energy router mounted on a wall with DC cables" className="aspect-square w-full object-cover" width={1254} height={1254} />
            </div>
            <div className="absolute -bottom-5 right-6 bg-ink px-5 py-3">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-primary">One per participating home</p>
            </div>
          </div>
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-background p-7">
                <f.icon className="h-7 w-7 text-accent" />
                <h3 className="mt-5 text-2xl font-bold">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-b border-border bg-primary">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <p className="max-w-4xl font-display text-4xl font-bold uppercase leading-tight text-primary-foreground sm:text-5xl">
            The router coordinates sharing. ARENA builds and maintains the system. You lease to own.
          </p>
        </div>
      </section>
      <BackupOverview />
      <ResidentBenefits />
      <CtaBand />
    </>
  );
}
