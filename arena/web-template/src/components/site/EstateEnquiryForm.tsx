import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BACKUP_NEEDS, enquirySchema, type Enquiry } from "@/lib/enquiries";
import { submitEstateEnquiry } from "@/lib/enquiries.functions";
import { CONTACT, WHATSAPP_URL } from "@/lib/site-content";

const control = "w-full min-w-0 border border-input bg-card px-3 py-3 text-base text-foreground outline-none focus-visible:border-accent focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-60";

export function EstateEnquiryForm({ requestType }: { requestType: "site_visit" | "suitability" }) {
  const submit = useServerFn(submitEstateEnquiry);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  const [saved, setSaved] = useState<Enquiry | null>(null);
  const suitability = requestType === "suitability";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const result = enquirySchema.safeParse({
      requestType,
      contactName: fields.get("contactName"), email: fields.get("email"), phone: fields.get("phone"),
      estateName: fields.get("estateName"), location: fields.get("location"), homeCount: fields.get("homeCount"),
      contactRole: fields.get("contactRole"), notes: fields.get("notes"), consent: fields.get("consent") === "on",
      website: fields.get("website"),
      ...(suitability ? { rooftops: fields.get("rooftops"), carports: fields.get("carports"), backupNeeds: fields.getAll("backupNeeds") } : {}),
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
    } catch {
      setFailure("We couldn’t save your request. Please try again, call us or contact us on WhatsApp.");
    } finally {
      setPending(false);
    }
  }

  if (saved) return <div className="border-l-4 border-accent py-3 pl-6" role="status">
    <CheckCircle2 className="h-9 w-9 text-accent" aria-hidden="true" />
    <h2 className="mt-5 text-4xl font-bold">{suitability ? "Estate details received" : "Visit request received"}</h2>
    <p className="mt-4 leading-relaxed text-muted-foreground">Your request for <strong className="text-foreground">{saved.estateName}</strong> in {saved.location}, with {saved.homeCount} homes, has been saved for ARENA’s review.</p>
    <p className="mt-3 leading-relaxed text-muted-foreground">{suitability ? "A site survey is needed to confirm suitability and equipment lease options." : "A visit date is not confirmed yet. ARENA will review your details before arranging the next step."}</p>
    <div className="mt-6 flex flex-wrap gap-3">
      <Button asChild variant="lime"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Talk on WhatsApp <ArrowUpRight /></a></Button>
      <Button variant="frame" onClick={() => setSaved(null)}>Submit another request</Button>
    </div>
  </div>;

  return <form onSubmit={handleSubmit} noValidate>
    <fieldset disabled={pending} className="min-w-0 space-y-9">
      <div>
        <h3 className="text-3xl font-bold">Your estate</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field errors={errors} name="estateName" label="Estate name"><input id="estateName" name="estateName" required maxLength={150} className={control} aria-invalid={Boolean(errors['estateName'])} /></Field>
          <Field errors={errors} name="location" label="Location / neighbourhood"><input id="location" name="location" required maxLength={200} className={control} aria-invalid={Boolean(errors['location'])} /></Field>
          <Field errors={errors} name="homeCount" label="Number of homes"><input id="homeCount" name="homeCount" type="number" min={1} max={100000} step={1} required className={control} aria-invalid={Boolean(errors['homeCount'])} /></Field>
          <Field errors={errors} name="contactRole" label="Your role"><select id="contactRole" name="contactRole" required defaultValue="" className={control} aria-invalid={Boolean(errors['contactRole'])}><option value="" disabled>Select your role</option><option value="estate_manager">Estate manager</option><option value="committee_member">Committee / association member</option><option value="developer">Developer</option><option value="resident">Resident</option><option value="other">Other</option></select></Field>
        </div>
      </div>
      {suitability && <div className="border-t border-border pt-8">
        <h3 className="text-3xl font-bold">Site & backup needs</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field errors={errors} name="rooftops" label="Potential rooftop space"><select id="rooftops" name="rooftops" defaultValue="" className={control} aria-invalid={Boolean(errors['rooftops'])}><option value="" disabled>Select rooftop availability</option><option value="available">Space available</option><option value="limited">Limited space</option><option value="unknown">Not sure — needs assessment</option></select></Field>
          <Field errors={errors} name="carports" label="Potential carport space"><select id="carports" name="carports" defaultValue="" className={control} aria-invalid={Boolean(errors['carports'])}><option value="" disabled>Select carport availability</option><option value="available">Space available</option><option value="limited">Limited space</option><option value="none">No carports</option><option value="unknown">Not sure — needs assessment</option></select></Field>
        </div>
        <fieldset className="mt-6"><legend className="text-sm font-medium">Critical loads needing backup</legend><div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">{BACKUP_NEEDS.map((need) => <label key={need.value} className="flex items-center gap-3 text-sm"><input type="checkbox" name="backupNeeds" value={need.value} className="h-4 w-4 accent-accent" />{need.label}</label>)}</div>{errors['backupNeeds'] && <p className="mt-3 text-sm text-destructive">{errors['backupNeeds']}</p>}</fieldset>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Solar is placed on viable roofs and carports, not necessarily every home. Heavy appliances remain on KPLC; ARENA supports critical-load backup alongside your existing connection.</p>
      </div>}
      <div className="border-t border-border pt-8">
        <h3 className="text-3xl font-bold">Your contact details</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field errors={errors} name="contactName" label="Full name"><input id="contactName" name="contactName" autoComplete="name" required maxLength={100} className={control} aria-invalid={Boolean(errors['contactName'])} /></Field>
          <Field errors={errors} name="phone" label="Phone number"><input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="+254 …" className={control} aria-invalid={Boolean(errors['phone'])} /></Field>
          <div className="sm:col-span-2"><Field errors={errors} name="email" label="Email address"><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} className={control} aria-invalid={Boolean(errors['email'])} /></Field></div>
          <div className="sm:col-span-2"><Field errors={errors} name="notes" label="Anything else we should know? (optional)"><textarea id="notes" name="notes" rows={4} maxLength={2000} className={control} /></Field></div>
        </div>
      </div>
      <div className="hidden" aria-hidden="true"><label htmlFor="enquiry-website">Website</label><input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="border-t border-border pt-6">
        <label className="flex items-start gap-3 text-sm leading-relaxed"><input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-accent" /><span>I agree that ARENA may use these details to contact me about this request. This does not subscribe me to newsletters.</span></label>
        {errors['consent'] && <p className="mt-2 text-sm text-destructive">Please agree to contact about this request.</p>}
        <p className="mt-3 text-xs text-muted-foreground">Read our <Link to="/privacy" className="text-accent underline underline-offset-4">privacy policy</Link>.</p>
        {Object.keys(errors).length > 0 && <p role="alert" className="mt-4 text-sm text-destructive">Please check the highlighted details before submitting.</p>}
        {failure && <p role="alert" className="mt-4 text-sm text-destructive">{failure} <a className="underline" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a></p>}
        <Button type="submit" variant="ink" size="xl" className="mt-6 h-auto min-h-14 max-w-full whitespace-normal py-4">{pending ? <><LoaderCircle className="animate-spin motion-reduce:animate-none" /> Saving request</> : <>{suitability ? "Submit estate for assessment" : "Request a site visit"}<Send /></>}</Button>
      </div>
    </fieldset>
  </form>;
}
function Field({ name, label, errors, children }: { name: string; label: string; errors: Record<string, string>; children: ReactNode }) {
  return <div className="min-w-0"><label htmlFor={name} className="mb-2 block text-sm font-medium">{label}</label>{children}{errors[name] && <p id={`${name}-error`} className="mt-2 text-sm text-destructive">{errors[name]}</p>}</div>;
}
