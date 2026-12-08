import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/cms";
import { FinalCtaSection } from "@/components/FinalCtaSection";

interface CaseStudyDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: study.title,
    description: study.summary,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyDetailProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const sections = [
    { number: "01", label: "Client Overview", body: study.clientOverview },
    { number: "02", label: "Business Challenge", body: study.businessChallenge },
    { number: "03", label: "Strategic Approach", body: study.strategicApproach },
    { number: "04", label: "Execution", body: study.execution },
    { number: "05", label: "Measurable Outcome", body: study.measurableOutcome },
  ];

  return (
    <>
      <section className="border-b border-gold/20 bg-navy bg-grid-dark py-20 text-white lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-gold hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold">
              {study.sector}
            </span>
            <span className="text-white/25">·</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-ivory/75">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {study.statusLabel}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.12] text-white sm:text-5xl">
            {study.title}
          </h1>

          <p className="mt-5 font-mono text-xs tracking-[0.14em] uppercase text-ivory/65">
            {study.engagementType}
          </p>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {study.summary}
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="divide-y divide-navy/15 border border-navy/15 bg-white">
            {sections.map((section) => (
              <div
                key={section.number}
                className="grid gap-4 p-8 sm:p-10 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-gold-dark">
                    {section.number}
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-navy">
                    {section.label}
                  </h2>
                </div>
                <div className="md:col-span-8">
                  <p className="text-base leading-relaxed text-navy/80">
                    {section.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
