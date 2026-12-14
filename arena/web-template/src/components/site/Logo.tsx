import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import logoIcon from "@/assets/arena-logo-icon.png.asset.json";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="ARENA home">
      <span className={cn("flex h-11 w-11 items-center justify-center", tone === "light" && "bg-ink-foreground p-1")}>
        <img src={logoIcon.url} alt="" className="h-full w-full object-contain transition-transform duration-700 group-hover:rotate-45" width={44} height={44} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-bold tracking-wide text-brand-orange">ARENA</span>
        <span
          className={cn(
            "hidden font-mono text-[0.55rem] uppercase tracking-[0.16em] sm:block",
            tone === "light" ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          Africa Renewables Advancement
        </span>
      </span>
    </Link>
  );
}
