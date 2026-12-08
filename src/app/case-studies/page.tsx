import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getAllCaseStudies } from "@/lib/cms";
import { PageHero } from "@/components/PageHero";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Selected Work & Case Studies",
  description:
    "Explore SN Digital's structured engagement architectures and verified client outcomes across B2B, healthcare, industrial, and technology sectors.",
};

export default function CaseStudiesPage() {
  const caseStudies = getAllCaseStudies();

  return (
    <>
      <PageHero
        eyebrow="Selected Work · CMS Archive"
        headline="Structured Strategy. Verified Results Only."
        description="Every engagement is documented around five disciplines: client overview, business challenge, strategic approach, execution, and measurable outcome."
      />

      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Verification Standard Banner */}
          <div className="mb-12 border-l-2 border-gold bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold-dark">
                  Strict Verification Protocol
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy/80">
                  SN Digital never publishes fabricated client names, synthetic
                  statistics, or unverified performance claims. Client metrics
                  are added to our CMS exclusively after formal audit sign-off
                  and mutual release authorisation. The architectures below
                  illustrate our engagement structure across priority sectors.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {caseStudies.map((study) => (
              <article
                key={study.slug}
                className="border border-navy/15 bg-white p-8 transition-colors duration-300 hover:border-gold sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/10 pb-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold-dark">
                      {study.sector}
                    </span>
                    <span className="text-navy/25">·</span>
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-navy/60">
                      {study.engagementType}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 border border-navy/15 bg-ivory px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-navy">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-gold-dark"
                      aria-hidden="true"
                    />
                    {study.statusLabel}
                  </span>
                </div>

                <h2 className="mt-6 font-serif text-3xl font-medium text-navy">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="transition-colors hover:text-gold-dark"
                  >
                    {study.title}
                  </Link>
                </h2>

                <p className="mt-3 max-w-3xl text-base leading-relaxed text-navy/75">
                  {study.summary}
                </p>

                <div className="mt-8 grid gap-6 border-t border-navy/10 pt-7 md:grid-cols-2 lg:grid-cols-5">
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-dark">
                      01 · Client Overview
                    </h3>
                    <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-navy/75">
                      {study.clientOverview}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-dark">
                      02 · Business Challenge
                    </h3>
                    <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-navy/75">
                      {study.businessChallenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-dark">
                      03 · Strategic Approach
                    </h3>
                    <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-navy/75">
                      {study.strategicApproach}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-dark">
                      04 · Execution
                    </h3>
                    <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-navy/75">
                      {study.execution}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-dark">
                      05 · Measurable Outcome
                    </h3>
                    <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-navy/75">
                      {study.measurableOutcome}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-navy transition-colors hover:text-gold-dark"
                  >
                    <span>Read Full Case Study Structure</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
