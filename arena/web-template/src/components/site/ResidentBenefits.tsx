import { Sun, Plane, CarFront } from "lucide-react";
import { RESIDENT_BENEFITS } from "@/lib/system-model";

const ICONS = [Sun, Plane, CarFront];

export function ResidentBenefits() {
  return <section className="border-b border-border bg-secondary"><div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24"><p className="eyebrow">Resident lease benefits</p><h2 className="mt-4 max-w-3xl text-5xl font-bold sm:text-6xl">Host solar. Share capacity. Reduce your lease.</h2><div className="mt-12 grid gap-8 md:grid-cols-3">{RESIDENT_BENEFITS.map((item, i) => { const Icon = ICONS[i] ?? Sun; return <div key={item.title}><Icon className="h-7 w-7 text-accent" /><h3 className="mt-5 text-3xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></div>; })}</div><p className="mt-8 border-t border-border pt-5 text-xs text-muted-foreground">Lease credit amounts and any EV charging arrangements are confirmed in your estate’s system lease agreement.</p></div></section>;
}