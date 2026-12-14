import { createFileRoute } from "@tanstack/react-router";
import { BatteryCharging, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { ResidentInterestForm } from "@/components/site/ResidentInterestForm";
import { UPFRONT_COST } from "@/lib/savings";

export const Route = createFileRoute("/express-interest")({
  head: () => ({ meta: [
    { title: "Express Interest — ARENA Backup for Gated Communities" },
    { name: "description", content: "Live in a gated community? Register your interest in ARENA’s automatic, maintained shared backup system with zero-upfront equipment leasing alongside KPLC." },
    { property: "og:title", content: "Express Your Interest in ARENA Shared Backup" },
    { property: "og:description", content: "Register your estate and contact details for ARENA’s review of reliable critical-load backup and lease-to-own equipment." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ExpressInterest,
});

function ExpressInterest() {
  return <>
    <PageHero eyebrow="Resident interest" title={<>Keep your home<br /><span className="text-accent">running with ARENA.</span></>} intro="Live in a gated community? Express your interest in reliable, automatic home backup with zero-upfront, lease-to-own equipment—built and maintained by ARENA alongside KPLC." />
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-20 lg:px-8">
      <div>
        <p className="eyebrow">Made for your community</p>
        <h2 className="mt-4 text-4xl font-bold">Your home.<br />A shared backup network.</h2>
        <div className="mt-7 flex gap-4"><BatteryCharging className="h-7 w-7 shrink-0 text-accent" /><p className="leading-relaxed text-muted-foreground">Dedicated battery, hybrid inverter and Energy Router for critical loads such as lighting, Wi-Fi, fridge and security, with automatic backup coordination.</p></div>
        <div className="mt-6 flex gap-4"><ShieldCheck className="h-7 w-7 shrink-0 text-accent" /><p className="leading-relaxed text-muted-foreground">KES {UPFRONT_COST} upfront. A maintained equipment lease with solar on viable rooftops and carports, neighbourhood sharing and KPLC standby backup.</p></div>
        <p className="mt-8 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">Registering interest is not a lease agreement or a confirmed installation. ARENA reviews your estate’s needs before confirming site assessment and equipment lease options.</p>
      </div>
      <div><h2 className="mb-6 text-4xl font-bold">Express your interest</h2><ResidentInterestForm /></div>
    </section>
  </>;
}