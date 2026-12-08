import type { Metadata } from "next";
import { getAllInsights } from "@/lib/cms";
import { PageHero } from "@/components/PageHero";
import { InsightsFilterGrid } from "@/components/InsightsFilterGrid";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Insights & Perspectives",
  description:
    "Executive perspectives from SN Digital covering business growth, digital transformation, search and AI visibility, performance marketing, customer acquisition, and brand strategy.",
};

export default function InsightsPage() {
  const articles = getAllInsights();

  return (
    <>
      <PageHero
        eyebrow="Insights & Perspectives"
        headline="Perspectives That Move Businesses Forward."
        description="Strategic briefings and editorial perspectives for founders, CEOs, and commercial leaders building durable digital growth systems."
      />

      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <InsightsFilterGrid articles={articles} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
