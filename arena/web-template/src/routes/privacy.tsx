import { createFileRoute } from "@tanstack/react-router";
import { Mail, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { CONTACT, NEWSLETTER_REMOVAL_URL } from "@/lib/site-content";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy — ARENA Contact Details & Newsletter" },
    { name: "description", content: "How ARENA uses estate enquiry details and newsletter subscriptions, how to request removal, and how to contact us about your information." },
    { property: "og:title", content: "ARENA Privacy Policy" },
    { property: "og:description", content: "Privacy information for estate enquiries, site visits and newsletter subscriptions at ARENA." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Privacy,
});

function Privacy() {
  return <>
    <PageHero eyebrow="Privacy" title={<>Your details.<br /><span className="text-accent">Handled with care.</span></>} intro="This notice covers information you give Africa Renewables Advancement Ltd (ARENA) through this website." />
    <section className="mx-auto max-w-4xl space-y-10 px-5 py-16 lg:px-8">
      <p className="text-sm text-muted-foreground">Last updated: 3 December 2026</p>
      <PrivacySection title="What we collect">
        When you request a visit or an estate assessment, we collect your name, email, phone number, role, estate name, location, number of homes and any site information or notes you provide. Resident expressions of interest collect your name, phone, optional email, estate, location and confirmation of residency and contact consent. Newsletter sign-ups collect your email address and the time you agreed to receive updates. Please do not include identity documents, payment information or other sensitive details in a request.
      </PrivacySection>
      <PrivacySection title="How we use your information">
        Enquiry and expression-of-interest details help us respond, discuss your estate’s backup needs and arrange a site assessment. Agreeing to contact about your request does not sign you up for newsletters. Newsletter emails are only requested through the separate newsletter consent checkbox.
      </PrivacySection>
      <PrivacySection title="Storage and service providers">
        Submitted enquiries, expressions of interest and newsletter records are stored privately in Lovable Cloud and are not available for other website visitors to read. Website hosting and service providers process information needed to operate the website. Technical information, such as connection details and error reports, may be processed to keep it working. Browser storage remembers whether you have seen the resident invitation during your visit or already submitted interest, so it does not repeatedly interrupt you. These preference flags contain no contact details.
      </PrivacySection>
      <PrivacySection title="Keeping and removing information">
        We retain information while it is needed to handle your request, maintain the relevant relationship or meet applicable legal obligations. Contact us to ask what information we hold about you, request a correction or request deletion. We may need to verify that the request comes from you before making changes.
      </PrivacySection>
      <div className="border-l-2 border-primary pl-5">
        <h2 className="text-3xl font-bold">Stop newsletter emails</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">Newsletter removal is currently handled by the ARENA team. Email us from your subscribed address, or include that address in your request. Opening the email link does not remove you automatically; send the message so our team can process it.</p>
        <Button asChild variant="frame" className="mt-5 h-auto min-h-11 whitespace-normal py-3"><a href={NEWSLETTER_REMOVAL_URL}><Mail /> Request newsletter removal <ArrowUpRight /></a></Button>
      </div>
      <PrivacySection title="WhatsApp and external links">
        WhatsApp and social links open third-party services with their own privacy policies. A WhatsApp conversation is separate from a saved website enquiry. Only send the information you are comfortable sharing with those services.
      </PrivacySection>
      <div className="border-t border-border pt-8">
        <h2 className="text-3xl font-bold">Contact ARENA about privacy</h2>
        <p className="mt-4 text-muted-foreground">{CONTACT.person} · {CONTACT.location}</p>
        <a href={`mailto:${CONTACT.email}?subject=Privacy%20request`} className="mt-3 inline-block break-all text-accent underline underline-offset-4">{CONTACT.email}</a>
      </div>
    </section>
  </>;
}

function PrivacySection({ title, children }: { title: string; children: string }) {
  return <div><h2 className="text-3xl font-bold">{title}</h2><p className="mt-4 leading-relaxed text-muted-foreground">{children}</p></div>;
}