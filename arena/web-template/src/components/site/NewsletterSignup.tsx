import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, LoaderCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { newsletterSchema } from "@/lib/newsletter";
import { subscribeToNewsletter } from "@/lib/newsletter.functions";
import { Link } from "@tanstack/react-router";
import { NEWSLETTER_REMOVAL_URL } from "@/lib/site-content";

export function NewsletterSignup() {
  const subscribe = useServerFn(subscribeToNewsletter);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = newsletterSchema.safeParse({ email, consent, website });
    if (!result.success) {
      setError("Enter a valid email and agree to receive the ARENA newsletter.");
      setStatus("error");
      return;
    }
    setStatus("pending");
    setError("");
    try {
      await subscribe({ data: result.data });
      setStatus("success");
      setEmail("");
      setConsent(false);
    } catch {
      setError("We couldn't save your sign-up. Please try again shortly.");
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="newsletter-title" className="border-b border-ink-border">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 md:grid-cols-2 lg:px-8">
        <div>
          <p className="eyebrow flex items-center gap-2 text-primary"><Mail className="h-4 w-4" /> ARENA newsletter</p>
          <h2 id="newsletter-title" className="mt-3 text-4xl font-bold">Stay connected</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">News from ARENA, community projects and shared backup updates.</p>
        </div>
        {status === "success" ? (
          <p role="status" className="flex items-center gap-3 text-primary"><Check className="h-5 w-5 shrink-0" /> Thank you — you're on the ARENA newsletter list.</p>
        ) : (
          <form onSubmit={submit} className="min-w-0">
            <label htmlFor="newsletter-email" className="mb-2 block text-sm">Email address</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input id="newsletter-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} disabled={status === "pending"} aria-describedby={status === "error" ? "newsletter-error" : undefined} className="h-14 min-w-0 flex-1 border border-ink-border bg-ink px-4 text-ink-foreground outline-none placeholder:text-ink-muted focus:border-primary" placeholder="you@example.com" />
              <Button type="submit" variant="lime" size="xl" disabled={status === "pending"}>
                {status === "pending" ? <>Subscribing <LoaderCircle className="animate-spin motion-reduce:animate-none" /></> : <>Subscribe <ArrowRight /></>}
              </Button>
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="newsletter-website">Website</label>
              <input id="newsletter-website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
            </div>
            <label className="mt-4 flex items-start gap-3 text-xs leading-relaxed text-ink-muted">
              <input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} disabled={status === "pending"} className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
              I agree to receive the ARENA newsletter by email.
            </label>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted"><Link to="/privacy" className="underline underline-offset-4 hover:text-primary">Privacy policy</Link> · <a href={NEWSLETTER_REMOVAL_URL} className="underline underline-offset-4 hover:text-primary">Request removal by email</a></p>
            {status === "error" && <p id="newsletter-error" role="alert" className="mt-3 text-sm text-primary">{error}</p>}
          </form>
        )}
      </div>
    </section>
  );
}