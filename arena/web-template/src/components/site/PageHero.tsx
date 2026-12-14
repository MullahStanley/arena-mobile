import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro: string }) {
  return (
    <section className="border-b border-border grid-lines-light">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-10 bg-accent" /> {eyebrow}
        </p>
        <h1 className="mt-6 max-w-5xl text-6xl font-bold sm:text-7xl lg:text-8xl animate-rise-in">{title}</h1>
        <p className="mt-8 max-w-2xl border-l-2 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">
          {intro}
        </p>
      </div>
    </section>
  );
}
