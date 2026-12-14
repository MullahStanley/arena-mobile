import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground grid-lines">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-lime" />
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 py-20 lg:flex-row lg:items-end lg:px-8 lg:py-28">
        <h2 className="max-w-3xl text-5xl font-bold sm:text-6xl lg:text-7xl">
          Ready to power <span className="text-primary">your estate?</span>
        </h2>
        <div className="flex flex-wrap gap-4">
          <Button asChild variant="lime" size="xl">
            <Link to="/contact">Book a site visit <ArrowUpRight /></Link>
          </Button>
          <Button asChild variant="frame-light" size="xl">
            <Link to="/how-it-works">See how it works</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
