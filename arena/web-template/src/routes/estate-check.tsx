import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BatteryCharging, Sun, Route as RouteIcon } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EstateEnquiryForm } from "@/components/site/EstateEnquiryForm";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/estate-check")({
  head: () => ({ meta: [
    { title: "Estate Suitability Check — ARENA Shared Backup" },
    { name: "description", content: "Submit your gated estate’s homes, rooftop and carport availability and critical backup needs for ARENA’s shared backup assessment." },
    { property: "og:title", content: "ARENA Estate Suitability Check" },
    { property: "og:description", content: "Request a site assessment for dedicated home batteries, selective solar and shared backup alongside KPLC." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: EstateCheck,
});

function EstateCheck() {
  return <>
    <PageHero eyebrow="Estate assessment" title={<>Shared backup.<br /><span className="text-accent">Is your estate ready?</span></>} intro="Tell us about your gated community. ARENA will review the details before a site survey confirms the design and equipment lease options." />
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:px-8">
      <div>
        <p className="eyebrow">What we assess</p>
        <h2 className="mt-4 text-4xl font-bold">The right fit<br />for your community</h2>
        <div className="mt-8 space-y-7">
          <AssessmentPoint icon={BatteryCharging} title="Home backup" text="Dedicated battery, hybrid inverter and router for critical loads in each participating home." />
          <AssessmentPoint icon={Sun} title="Selective solar" text="Viable rooftops and carports across the estate, even when some homes cannot host panels." />
          <AssessmentPoint icon={RouteIcon} title="Shared connections" text="Routes for the underground DC link and KPLC standby backup alongside existing meters." />
        </div>
        <p className="mt-8 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">This is a request for review, not automatic approval or a confirmed installation offer. ARENA confirms suitability after assessing the site.</p>
        <Button asChild variant="frame" className="mt-6"><Link to="/contact">Prefer to talk first? <ArrowUpRight /></Link></Button>
      </div>
      <div><h2 className="mb-8 text-4xl font-bold">Request an assessment</h2><EstateEnquiryForm requestType="suitability" /></div>
    </section>
  </>;
}

function AssessmentPoint({ icon: Icon, title, text }: { icon: typeof Sun; title: string; text: string }) {
  return <div className="flex gap-4"><Icon className="mt-1 h-6 w-6 shrink-0 text-accent" /><div><h3 className="text-2xl font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div></div>;
}