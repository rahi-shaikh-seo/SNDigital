import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Start a Strategic Conversation",
  description:
    "Connect with SN Digital in Ahmedabad, Gujarat, India. Call +91 96010 15102 or submit a strategic growth brief.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Strategic Advisory Desk"
        headline="Start a Strategic Conversation."
        description="Whether you are redefining your market position, scaling qualified demand, or modernising your digital flagship, our leadership team welcomes a focused discussion."
      />

      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Direct Executive Channels */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold-dark">
                  Direct Channels
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-navy">
                  Connect Directly With Leadership.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-navy/75 sm:text-base">
                  We work selectively with established businesses, B2B
                  organisations, and ambitious brands ready for structured
                  long-term growth.
                </p>
              </div>

              <div className="divide-y divide-navy/15 border border-navy/15 bg-white">
                <div className="p-6">
                  <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-gold-dark">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Direct Telephone</span>
                  </div>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="mt-2 block font-serif text-2xl font-medium text-navy transition-colors hover:text-gold-dark"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-navy/60">
                    Click to call our Ahmedabad advisory line directly.
                  </p>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-gold-dark">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Executive Desk</span>
                  </div>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 font-serif text-2xl font-medium text-navy transition-colors hover:text-gold-dark"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <p className="mt-1 text-xs text-navy/60">
                    Direct consultation scheduling via +91 96010 15102.
                  </p>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-gold-dark">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Headquarters</span>
                  </div>
                  <p className="mt-2 font-serif text-2xl font-medium text-navy">
                    {siteConfig.location.full}
                  </p>
                  <p className="mt-1 text-xs text-navy/60">
                    {siteConfig.location.serviceReach}
                  </p>
                </div>
              </div>
            </div>

            {/* Strategic Brief Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
