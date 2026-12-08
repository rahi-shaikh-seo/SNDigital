import type { Metadata } from "next";
import { targetIndustries } from "@/data/industries";
import { PageHero } from "@/components/PageHero";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "SN Digital partners with ambitious businesses across B2B, Healthcare, Real Estate, Manufacturing, Education, SaaS, D2C, and Hospitality.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Sector Focus"
        headline="Built for Businesses Ready to Think Bigger."
        description="We work with established organisations, category challengers, and leadership teams across high-consideration industries where trust, authority, and measurable pipeline matter."
      />

      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            {targetIndustries.map((industry) => (
              <article
                key={industry.code}
                id={industry.code.toLowerCase()}
                className="flex flex-col justify-between border border-navy/15 bg-white p-8 transition-colors duration-300 hover:border-gold"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-navy/10 pb-4">
                    <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold-dark">
                      {industry.code}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-navy/50">
                      Strategic Practice
                    </span>
                  </div>

                  <h2 className="mt-5 font-serif text-3xl font-medium text-navy">
                    {industry.name}
                  </h2>

                  <p className="mt-3 text-base font-medium leading-relaxed text-navy/85">
                    {industry.headline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-navy/70">
                    {industry.context}
                  </p>
                </div>

                <div className="mt-7 border-t border-navy/10 pt-5">
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold-dark">
                    Core Growth Priorities
                  </p>
                  <ul className="mt-3 space-y-2">
                    {industry.strategicFocus.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs font-medium text-navy/80"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-3 shrink-0 bg-gold-dark"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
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
