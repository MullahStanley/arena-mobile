import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, BatteryCharging, Building2, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ResidentInterestForm } from "./ResidentInterestForm";
import { INTEREST_POPUP_DELAY_MS, INTEREST_SESSION_KEY, INTEREST_SUBMITTED_KEY, shouldShowInterestPopup } from "@/lib/resident-interest";
import { UPFRONT_COST } from "@/lib/savings";

export function ResidentInterestPopup() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"invitation" | "form">("invitation");

  useEffect(() => {
    let seenThisVisit = false;
    let alreadySubmitted = false;
    try {
      seenThisVisit = window.sessionStorage.getItem(INTEREST_SESSION_KEY) === "true";
      alreadySubmitted = window.localStorage.getItem(INTEREST_SUBMITTED_KEY) === "true";
    } catch { /* The invitation also works without browser storage. */ }
    if (!shouldShowInterestPopup(pathname, seenThisVisit, alreadySubmitted)) return;
    const timer = window.setTimeout(() => {
      // Do not interrupt a visitor who has already started another enquiry form.
      if (document.activeElement?.closest("form")) return;
      try { window.sessionStorage.setItem(INTEREST_SESSION_KEY, "true"); } catch { /* Nonessential session preference. */ }
      setStep("invitation");
      setOpen(true);
    }, INTEREST_POPUP_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-lg gap-0 overflow-y-auto border-ink p-0 sm:rounded-none">
      {step === "invitation" ? <>
        <div className="border-b border-ink bg-primary px-6 pb-6 pt-8 text-primary-foreground sm:px-8">
          <p className="flex items-center gap-2 pr-6 font-mono text-xs font-semibold uppercase"><Building2 className="h-4 w-4" /> ARENA · Resident interest</p>
          <DialogTitle className="mt-5 text-4xl font-bold leading-none tracking-normal">Live in a<br />gated community?</DialogTitle>
        </div>
        <div className="px-6 py-7 sm:px-8">
          <h3 className="text-3xl font-bold">Keep your home running.</h3>
          <DialogDescription className="mt-4 text-base leading-relaxed">Express your interest in reliable, automatic home backup—built and maintained by ARENA, with a zero-upfront equipment lease alongside KPLC.</DialogDescription>
          <div className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-5">
            <div><BatteryCharging className="h-6 w-6 text-accent" /><p className="mt-2 text-sm font-medium">Lights. Wi-Fi. Fridge.</p><p className="mt-1 text-xs text-muted-foreground">Critical-load backup</p></div>
            <div><ShieldCheck className="h-6 w-6 text-accent" /><p className="mt-2 text-sm font-medium">KES {UPFRONT_COST} upfront</p><p className="mt-1 text-xs text-muted-foreground">Lease to own</p></div>
          </div>
          <Button variant="ink" className="mt-6 h-12 w-full" onClick={() => setStep("form")}>Yes — express my interest <ArrowUpRight /></Button>
          <Button variant="ghost" className="mt-2 w-full text-muted-foreground" onClick={() => setOpen(false)}>Not now</Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">Not a resident? <Link to="/contact" onClick={() => setOpen(false)} className="text-accent underline underline-offset-4">Talk to ARENA</Link></p>
        </div>
      </> : <div className="px-6 py-7 sm:px-8">
        <p className="pr-6 font-mono text-xs font-semibold uppercase text-accent">ARENA · Expression of interest</p>
        <DialogTitle className="mt-4 text-3xl font-bold leading-none tracking-normal">Let’s start with your estate.</DialogTitle>
        <DialogDescription className="mb-6 mt-3 leading-relaxed">Share a few details so ARENA can review your interest in a shared backup system.</DialogDescription>
        <ResidentInterestForm />
      </div>}
    </DialogContent>
  </Dialog>;
}