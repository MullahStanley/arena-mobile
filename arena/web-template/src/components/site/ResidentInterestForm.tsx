import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, ArrowUpRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { expressResidentInterest } from "@/lib/resident-interest.functions";
import { residentInterestSchema, INTEREST_SUBMITTED_KEY, type ResidentInterest } from "@/lib/resident-interest";
import { WHATSAPP_URL } from "@/lib/site-content";

const inputClass = "w-full min-w-0 border border-input bg-card px-3 py-2.5 text-base text-foreground outline-none focus:border-accent focus:ring-1 focus:ring-ring";
const FIELDS = [
  { name: "contactName", label: "Full name", type: "text", max: 100, autoComplete: "name" },
  { name: "phone", label: "Phone number", type: "tel", max: 30, autoComplete: "tel" },
  { name: "estateName", label: "Estate name", type: "text", max: 150, autoComplete: "off" },
  { name: "location", label: "Location / neighbourhood", type: "text", max: 200, autoComplete: "off" },
  { name: "email", label: "Email address (optional)", type: "email", max: 254, autoComplete: "email" },
] as const;

export function ResidentInterestForm() {
  const submit = useServerFn(expressResidentInterest);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  const [saved, setSaved] = useState<ResidentInterest | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const result = residentInterestSchema.safeParse({
      contactName: fields.get("contactName"), phone: fields.get("phone"),
      estateName: fields.get("estateName"), location: fields.get("location"), email: fields.get("email"),
      isResident: fields.get("isResident") === "on", consent: fields.get("consent") === "on", website: fields.get("website"),
    });
    setFailure("");
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) nextErrors[String(issue.path[0])] = issue.message;
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setPending(true);
    try {
      await submit({ data: result.data });
      setSaved(result.data);
      try { window.localStorage.setItem(INTEREST_SUBMITTED_KEY, "true"); } catch { /* Submission still succeeds when storage is unavailable. */ }
    } catch {
      setFailure("We couldn’t save your interest. Please try again or contact ARENA on WhatsApp.");
    } finally {
      setPending(false);
    }
  }

  if (saved) return <div role="status" className="py-3">
    <CheckCircle2 className="h-10 w-10 text-accent" aria-hidden="true" />
    <h3 className="mt-5 text-3xl font-bold">Your interest is registered.</h3>
    <p className="mt-4 leading-relaxed text-muted-foreground">Thank you, {saved.contactName}. Your interest for <strong className="text-foreground">{saved.estateName}</strong> in {saved.location} has been saved for ARENA’s review.</p>
    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">This is not an equipment lease or a confirmed installation. A site assessment is needed before ARENA confirms the options for your estate.</p>
    <Button asChild variant="ink" className="mt-6"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Talk to ARENA <ArrowUpRight /></a></Button>
  </div>;

  return <form onSubmit={handleSubmit} noValidate>
    <fieldset disabled={pending} className="min-w-0">
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => <div key={field.name} className={field.name === "email" ? "min-w-0 sm:col-span-2" : "min-w-0"}>
          <label htmlFor={`interest-${field.name}`} className="mb-1.5 block text-sm font-medium">{field.label}</label>
          <input id={`interest-${field.name}`} name={field.name} type={field.type} autoComplete={field.autoComplete} required={field.name !== "email"} maxLength={field.max} className={inputClass} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `interest-${field.name}-error` : undefined} />
          {errors[field.name] && <p id={`interest-${field.name}-error`} className="mt-1 text-xs text-destructive">{errors[field.name]}</p>}
        </div>)}
      </div>
      <div className="mt-5 space-y-3">
        <label className="flex items-start gap-3 text-sm leading-relaxed"><input name="isResident" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-accent" required /><span>I live in a gated community.</span></label>
        {errors['isResident'] && <p className="text-xs text-destructive">Please confirm that you are a gated-community resident.</p>}
        <label className="flex items-start gap-3 text-sm leading-relaxed"><input name="consent" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-accent" required /><span>ARENA may contact me about a shared backup system for my estate. This does not subscribe me to newsletters.</span></label>
        {errors['consent'] && <p className="text-xs text-destructive">Please agree to contact about your interest.</p>}
      </div>
      <div hidden aria-hidden="true"><label htmlFor="interest-website">Website</label><input id="interest-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <p className="mt-3 text-xs text-muted-foreground">Your details stay private. <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">Privacy policy</a></p>
      {Object.keys(errors).length > 0 && <p role="alert" className="mt-3 text-sm text-destructive">Please check the details above.</p>}
      {failure && <p role="alert" className="mt-3 text-sm text-destructive">{failure}</p>}
      <Button type="submit" variant="ink" className="mt-5 h-auto min-h-12 w-full whitespace-normal px-4 py-3">{pending ? <><LoaderCircle className="animate-spin motion-reduce:animate-none" /> Saving your interest</> : <>Register my interest <ArrowUpRight /></>}</Button>
    </fieldset>
  </form>;
}