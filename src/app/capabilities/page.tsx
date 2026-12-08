import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { PillarsShowcase } from "@/components/PillarsShowcase";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Capabilities — Five Growth Pillars",
  description:
    "Explore SN Digital's five strategic capabilities: Growth Strategy, Demand Generation, Search & AI Visibility, Performance Marketing, and Brand & Digital Experience.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Strategic Capabilities"
        headline="Five Growth Pillars. One Connected System."
        description="Rather than offering fragmented, tactical services, SN Digital organises every capability into five integrated pillars engineered to accelerate measurable business growth."
      />

      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Our Five Growth Pillars"
            headline="Turning Digital Opportunities Into Business Growth."
            description="Each pillar operates seamlessly alongside the others—connecting strategic positioning with demand capture, AI-era search authority, attribution-led media, and flagship digital experiences."
            theme="light"
          />

          <div className="mt-14">
            <PillarsShowcase detailed />
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-navy/15 bg-navy p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold">
                Tailored Engagement Architecture
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium sm:text-3xl">
                Every mandate is scoped around your commercial objectives.
              </h3>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 border border-gold bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-navy transition-colors hover:bg-transparent hover:text-gold"
            >
              <span>Discuss Your Growth</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
