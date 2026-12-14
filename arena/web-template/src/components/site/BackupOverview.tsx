import { BatteryCharging, Cpu, Network, ArrowRight } from "lucide-react";
import { HOME_EQUIPMENT, BACKUP_TIERS } from "@/lib/system-model";

const EQUIPMENT_ICONS = [BatteryCharging, Cpu, Network];

export function BackupOverview() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <p className="eyebrow">Dedicated backup, alongside KPLC</p>
        <h2 className="mt-4 max-w-3xl text-5xl font-bold sm:text-6xl">Three devices. Every participating home.</h2>
        <div className="mt-10 grid gap-px border border-border bg-border md:grid-cols-3">
          {HOME_EQUIPMENT.map((item, i) => {
            const Icon = EQUIPMENT_ICONS[i] ?? Network;
            return <div key={item.title} className="bg-background p-7"><Icon className="h-7 w-7 text-accent" /><h3 className="mt-5 text-2xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></div>;
          })}
        </div>
        <div className="mt-10 grid gap-8 border-y border-border py-8 md:grid-cols-2">
          <div><h3 className="text-2xl font-bold">ARENA critical-load backup</h3><p className="mt-3 text-muted-foreground">Lighting, Wi-Fi, fridge, TV, security and home office use a dedicated backup circuit.</p></div>
          <div><h3 className="text-2xl font-bold">Your KPLC meter stays</h3><p className="mt-3 text-muted-foreground">Heavy appliances such as instant showers and ovens remain on KPLC. ARENA works alongside your existing connection, with zero back-feed.</p></div>
        </div>
        <p className="eyebrow mt-12">Automatic 3-tier failover</p>
        <ol className="mt-6 grid gap-8 md:grid-cols-3">
          {BACKUP_TIERS.map((tier, i) => <li key={tier.title}><div className="flex items-center gap-3"><span className="font-mono text-sm text-accent">0{i + 1}</span>{i < 2 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}</div><h3 className="mt-3 text-2xl font-bold">{tier.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tier.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}