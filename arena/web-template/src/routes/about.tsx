import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { ADVISORS, TEAM, initials } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ARENA — Africa Renewables Advancement Ltd" },
      {
        name: "description",
        content:
          "Meet the team behind ARENA, an Energy-as-a-Service company building and maintaining equipment-leased shared backup networks alongside KPLC for urban gated communities in Africa.",
      },
      { property: "og:title", content: "About ARENA — Our Team & Advisors" },
      {
        property: "og:description",
        content: "The Nairobi team behind dedicated home batteries, selective solar, shared backup and equipment leasing alongside KPLC.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function Person({
  name,
  role,
  bio,
  tone,
  photo,
}: {
  name: string;
  role: string;
  bio: string;
  tone: "lime" | "ink";
  photo?: string;
}) {
  return (
    <article className="border border-ink bg-card">
      {photo ? (
        <div className="aspect-[4/3] overflow-hidden bg-ink">
          <img
            src={photo}
            alt={`${name}, ${role}`}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
        </div>
      ) : (
        <div className={tone === "lime" ? "flex aspect-[4/3] items-end bg-primary p-6" : "flex aspect-[4/3] items-end bg-ink p-6 grid-lines"}>
          <span className={tone === "lime" ? "font-display text-8xl font-extrabold text-primary-foreground" : "font-display text-8xl font-extrabold text-primary"}>
            {initials(name)}
          </span>
        </div>
      )}
      <div className="p-6">
        <p className="eyebrow">{role}</p>
        <h3 className="mt-2 text-3xl font-bold">{name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{bio}</p>
      </div>
    </article>
  );
}

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Advancing <span className="text-accent">renewables</span> across Africa</>}
        intro="Africa Renewables Advancement Ltd (ARENA) is a Nairobi-based urban clean-energy infrastructure and Energy-as-a-Service company. We build and maintain parallel shared backup networks: battery, hybrid inverter and router in every participating home, solar on viable rooftops and carports, and KPLC standby backup with zero back-feed. Fixed equipment leases are approximately 29% below baseline KPLC, with on-site hardware ownership after up to nine years, solar host rebates and Vacation Mode discounts."
      />
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <p className="eyebrow">Our team</p>
          <h2 className="mt-4 text-5xl font-bold sm:text-6xl">The experts</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TEAM.map((p) => <Person key={p.name} {...p} tone="lime" />)}
          </div>
        </div>
      </section>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <p className="eyebrow">Guidance</p>
          <h2 className="mt-4 text-5xl font-bold sm:text-6xl">Advisory board</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {ADVISORS.map((p) => <Person key={`${p.name}-${p.role}`} {...p} tone="ink" />)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
