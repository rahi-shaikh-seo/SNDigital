import type { Metadata } from "next";
import Image from "next/image";
import { growthFramework } from "@/data/framework";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { GrowthFrameworkInteractive } from "@/components/GrowthFrameworkInteractive";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Our Approach — SN Growth Framework",
  description:
    "Discover SN Digital's proprietary six-stage SN Growth Framework: Understand, Strategise, Position, Activate, Optimise, and Scale.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Methodology · SN Growth Framework"
        headline="An Integrated Approach to Sustainable Growth."
        description="Growth is engineered, not improvised. Our six-stage SN Growth Framework establishes strategic clarity before activation, ensuring every channel compounds long-term business value."
      />

      {/* Interactive Framework Section */}
      <section className="border-b border-gold/20 bg-charcoal py-24 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Interactive Blueprint"
            headline="Six Disciplined Stages From Diagnosis to Scale."
            theme="dark"
          />

          <GrowthFrameworkInteractive />
        </div>
      </section>

      {/* Complete Vertical Architectural Breakdown */}
      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Stage-by-Stage Execution"
                headline="Strategy Before Execution. Rigour at Every Stage."
                theme="light"
              />
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-navy/15 bg-navy">
                <Image
                  src="/images/strategy-abstract.jpg"
                  alt="Abstract layered architectural elevation symbolizing precision strategic planning"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 divide-y divide-navy/15 border-y border-navy/15">
            {growthFramework.map((stage) => (
              <div
                key={stage.step}
                className="grid gap-6 py-9 lg:grid-cols-12 lg:gap-10"
              >
                <div className="flex items-baseline gap-4 lg:col-span-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-gold-dark">
                    {stage.step}
                  </span>
                  <h3 className="font-serif text-3xl font-medium text-navy">
                    {stage.name}
                  </h3>
                </div>

                <div className="lg:col-span-5">
                  <p className="font-medium text-navy">{stage.summary}</p>
                  <p className="mt-2 text-sm leading-relaxed text-navy/75">
                    {stage.focus}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold-dark">
                    Stage Outputs
                  </p>
                  <ul className="mt-3 space-y-2">
                    {stage.keyOutputs.map((output) => (
                      <li
                        key={output}
                        className="flex items-start gap-2.5 text-xs font-medium text-navy/80"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-3 shrink-0 bg-gold-dark"
                        />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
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
