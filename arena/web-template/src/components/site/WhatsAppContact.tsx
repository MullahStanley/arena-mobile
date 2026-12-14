import { MessageCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/site-content";
import { Link } from "@tanstack/react-router";

export function WhatsAppContact() {
  return (
    <section className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-5 py-8 lg:flex-row lg:items-center lg:px-8">
      <h2 className="text-3xl font-bold">Talk to ARENA about your estate</h2>
      <div className="flex flex-wrap gap-3">
      <Button asChild variant="frame" className="h-12"><Link to="/express-interest">Express interest <ArrowUpRight /></Link></Button>
      <Button asChild variant="ink" className="h-12 shrink-0 gap-2 px-4" title="Chat with ARENA on WhatsApp">
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with ARENA on WhatsApp">
          <MessageCircle aria-hidden="true" /><span>WhatsApp</span><ArrowUpRight aria-hidden="true" />
        </a>
      </Button>
      </div>
      </div>
    </section>
  );
}