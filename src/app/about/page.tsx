import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { differentiators } from "@/data/differentiators";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "About SN Digital",
  description:
    "SN Digital is a premier Growth & Digital Transformation Agency in Ahmedabad, Gujarat, India. Strategy before execution—Your Growth, Our Strategy.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SN Digital · Ahmedabad, India"
        headline="Marketing Is Not the Objective. Business Growth Is."
        description="SN Digital was established to bridge the gap between executive business strategy and modern digital execution—serving ambitious enterprises across India and global markets."
      />

      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Our Brand Promise"
                headline="Your Growth, Our Strategy."
                theme="light"
              />

              <div className="mt-6 space-y-5 text-base leading-relaxed text-navy/80 sm:text-lg">
                <p>{siteConfig.promise}</p>
                <p>
                  Traditional marketing vendors focus on isolated outputs—clicks,
                  impressions, or disconnected social calendars. Yet ambitious
                  companies rarely fail from a lack of activity; they stall from
                  a lack of commercial alignment.
                </p>
                <p>
                  Rooted in Ahmedabad&apos;s entrepreneurial and industrial
                  landscape, we partner with founders, CEOs, and leadership teams
                  who expect consulting-calibre thinking combined with modern
                  technological execution.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/approach"
                  className="inline-flex items-center gap-2 border border-navy bg-navy px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                >
                  <span>Explore Our Approach</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-navy/15 bg-white p-3 sm:p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/editorial-architecture.jpg"
                    alt="Executive consulting environment representing SN Digital's clarity and authority"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-3 font-mono text-[10px] tracking-[0.18em] uppercase text-navy/60">
                  <span>{siteConfig.location.full}</span>
                  <span className="text-gold-dark">{siteConfig.tagline}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Partnership Standards"
            headline="More Than an Agency. A Strategic Growth Partner."
            description="We don't believe in disconnected marketing activities. We believe in building an ecosystem where every digital initiative contributes to a larger business objective."
            theme="light"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item) => (
              <div
                key={item.number}
                className="border border-navy/15 bg-ivory/40 p-7"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-gold-dark">
                  {item.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
