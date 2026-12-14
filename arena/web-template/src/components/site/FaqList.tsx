import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Faq } from "@/lib/site-content";

export function FaqList({ items, idPrefix = "faq" }: { items: readonly Faq[]; idPrefix?: string }) {
  return (
    <Accordion type="single" collapsible className="border border-ink bg-card">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`${idPrefix}-${i}`} className="border-b border-border last:border-b-0">
          <AccordionTrigger className="items-start gap-4 px-5 py-5 hover:no-underline sm:px-7 sm:py-6">
            <span className="flex flex-1 items-baseline gap-4 text-left">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-2xl font-bold uppercase leading-tight text-foreground sm:text-3xl">
                {f.q}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-5 sm:px-7">
            <p className="max-w-2xl pb-6 pl-9 text-sm leading-relaxed text-muted-foreground sm:pl-10">
              {f.a}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
