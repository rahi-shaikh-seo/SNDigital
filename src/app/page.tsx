import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { targetIndustries } from "@/data/industries";
import { differentiators } from "@/data/differentiators";
import { getAllCaseStudies, getAllInsights } from "@/lib/cms";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { HeroEcosystemVisual } from "@/components/HeroEcosystemVisual";
import { PillarsShowcase } from "@/components/PillarsShowcase";
import { GrowthFrameworkInteractive } from "@/components/GrowthFrameworkInteractive";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export default function HomePage() {
  const caseStudies = getAllCaseStudies();
  const insights = getAllInsights().slice(0, 3);

  return (
    <>
      {/* 1. HOMEPAGE HERO */}
      <section className="relative overflow-hidden border-b border-gold/20 bg-navy bg-grid-dark text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium tracking-[0.22em] uppercase text-gold">
                  {siteConfig.eyebrowLocation}
                </span>
              </div>

              <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.75rem]">
                Your Next Stage of Growth Starts With a Better Strategy.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
                We help ambitious businesses transform their digital presence into
                a measurable growth engine through strategy, technology,
                performance marketing and creative intelligence.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="/approach"
                  className="group inline-flex items-center justify-center gap-2.5 border border-gold bg-gold px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-navy transition-all duration-300 hover:bg-transparent hover:text-gold"
                >
                  <span>Explore Our Approach</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 border border-white/25 px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors duration-300 hover:border-gold hover:text-gold"
                >
                  <span>Discuss Your Growth</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-7 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold">
                    Tagline
                  </p>
                  <p className="mt-1 font-serif text-base text-ivory">
                    {siteConfig.tagline}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold">
                    Operating Ethos
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                    Strategy before execution.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold">
                    Mandate
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                    {siteConfig.secondaryPositioning}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroEcosystemVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION / BRAND PHILOSOPHY */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <SectionHeader
                  eyebrow="Brand Philosophy"
                  headline="Marketing Is Not the Objective. Business Growth Is."
                  theme="light"
                />

                <div className="mt-7 space-y-5 text-base leading-relaxed text-navy/80 sm:text-lg">
                  <p>
                    At SN Digital, we believe sustainable growth comes from more
                    than individual marketing activities.
                  </p>
                  <p>
                    It requires a connected strategy where brand positioning,
                    customer acquisition, search visibility, performance
                    marketing and digital experiences work together.
                  </p>
                  <p>
                    We bring these elements together to help businesses compete
                    with greater clarity, confidence and impact.
                  </p>
                </div>

                <div className="mt-9 grid gap-4 border-t border-navy/15 pt-7 sm:grid-cols-2">
                  <div className="border-l-2 border-gold pl-4">
                    <p className="font-serif text-lg font-medium text-navy">
                      Growth is engineered, not improvised.
                    </p>
                    <p className="mt-1 text-xs text-navy/65">
                      Disciplined commercial planning before channel spend.
                    </p>
                  </div>
                  <div className="border-l-2 border-gold pl-4">
                    <p className="font-serif text-lg font-medium text-navy">
                      Predictable demand systems.
                    </p>
                    <p className="mt-1 text-xs text-navy/65">
                      Turning digital opportunities into measurable business growth.
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-navy transition-colors hover:text-gold-dark"
                  >
                    <span>About SN Digital</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative border border-navy/15 bg-white p-3 sm:p-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src="/images/editorial-architecture.jpg"
                      alt="Minimalist executive architectural space reflecting clarity, poise, and strategic discipline"
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-3 font-mono text-[10px] tracking-[0.18em] uppercase text-navy/60">
                    <span>Ahmedabad · India &amp; Global Markets</span>
                    <span className="text-gold-dark">Your Growth, Our Strategy.</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR FIVE GROWTH PILLARS */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Our Five Growth Pillars"
                headline="Integrated Capabilities Engineered for Commercial Impact."
                description="Your business deserves more than fragmented marketing campaigns. We unify five core strategic disciplines into a single growth engine."
                theme="light"
              />
              <Link
                href="/capabilities"
                className="inline-flex shrink-0 items-center gap-2 border border-navy bg-navy px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
              >
                <span>View Full Capabilities</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-14">
              <PillarsShowcase />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. OUR APPROACH (SN GROWTH FRAMEWORK) */}
      <section className="border-y border-gold/20 bg-charcoal bg-grid-dark py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Our Approach · SN Growth Framework"
                headline="An Integrated Approach to Sustainable Growth."
                description="Our proprietary six-stage methodology aligns commercial intelligence, market positioning, and execution telemetry into repeatable scale."
                theme="dark"
              />
              <Link
                href="/approach"
                className="inline-flex shrink-0 items-center gap-2 border border-gold/50 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-gold transition-colors hover:bg-gold hover:text-navy"
              >
                <span>Explore Methodology</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <GrowthFrameworkInteractive />
          </Reveal>
        </div>
      </section>

      {/* 5. WHO WE WORK WITH */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Who We Work With"
                headline="Built for Businesses Ready to Think Bigger."
                description="We partner with established organisations, ambitious leadership teams, and high-consideration B2B and consumer brands across eight core sectors."
                theme="light"
              />
              <Link
                href="/industries"
                className="inline-flex shrink-0 items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-navy transition-colors hover:text-gold-dark"
              >
                <span>Explore Sector Practice</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-14 grid gap-px border border-navy/15 bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
              {targetIndustries.map((industry) => (
                <Link
                  key={industry.code}
                  href={`/industries#${industry.code.toLowerCase()}`}
                  className="group flex flex-col justify-between bg-white p-7 transition-colors duration-300 hover:bg-navy hover:text-white"
                >
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold-dark group-hover:text-gold">
                      {industry.code}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-medium text-navy group-hover:text-white">
                      {industry.name}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-navy/70 group-hover:text-ivory/75">
                      {industry.headline}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-navy/60 group-hover:text-gold">
                    <span>Sector Focus</span>
                    <ArrowRight
                      className="h-3 w-3 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. WHY SN DIGITAL */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionHeader
                  eyebrow="Why SN Digital"
                  headline="More Than an Agency. A Strategic Growth Partner."
                  theme="light"
                />
              </div>
              <div className="lg:col-span-5">
                <blockquote className="border-l-2 border-gold pl-5 font-serif text-lg italic leading-relaxed text-navy/85">
                  &ldquo;We don&apos;t believe in disconnected marketing
                  activities. We believe in building an ecosystem where every
                  digital initiative contributes to a larger business
                  objective.&rdquo;
                </blockquote>
              </div>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {differentiators.map((item) => (
                <div
                  key={item.number}
                  className="border border-navy/15 bg-ivory/45 p-7 transition-colors duration-300 hover:border-gold hover:bg-ivory/80"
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
          </Reveal>
        </div>
      </section>

      {/* 7. SELECTED WORK / CASE STUDIES (CMS-READY, STRICTLY VERIFIED POLICY) */}
      <section className="border-t border-gold/20 bg-navy py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Selected Work & Case Studies"
                headline="Structured Engagements. Verified Outcomes Only."
                description="We adhere strictly to transparent reporting—we never publish fabricated client claims, synthetic metrics, or unverified projections."
                theme="dark"
              />
              <Link
                href="/case-studies"
                className="inline-flex shrink-0 items-center gap-2 border border-gold/50 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-gold transition-colors hover:bg-gold hover:text-navy"
              >
                <span>View Case Study Archive</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {caseStudies.map((study) => (
                <article
                  key={study.slug}
                  className="group flex flex-col justify-between border border-white/15 bg-charcoal p-7 transition-colors duration-300 hover:border-gold"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-gold">
                        {study.sector}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.12em] uppercase text-ivory/60">
                        <ShieldCheck className="h-3 w-3 text-gold" aria-hidden="true" />
                        {study.verified ? "Verified Result" : "NDA Blueprint"}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-white group-hover:text-gold-light">
                      <Link href={`/case-studies/${study.slug}`}>
                        {study.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-xs font-mono tracking-wider uppercase text-ivory/50">
                      {study.engagementType}
                    </p>

                    <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm text-ivory/75">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-gold">
                          Challenge:{" "}
                        </span>
                        <span className="line-clamp-2">{study.businessChallenge}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-gold">
                          Outcome Standard:{" "}
                        </span>
                        <span className="line-clamp-2">{study.measurableOutcome}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-4">
                    <Link
                      href={`/case-studies/${study.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-gold transition-colors hover:text-white"
                    >
                      <span>Examine Engagement Blueprint</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. INSIGHTS & PERSPECTIVES */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Insights & Perspectives"
                headline="Perspectives That Move Businesses Forward."
                description="Executive viewpoints on business growth, digital transformation, search and AI visibility, performance marketing, customer acquisition, and brand strategy."
                theme="light"
              />
              <Link
                href="/insights"
                className="inline-flex shrink-0 items-center gap-2 border border-navy bg-navy px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
              >
                <span>All Perspectives</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {insights.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between border border-navy/15 bg-white p-7 transition-colors duration-300 hover:border-gold"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-navy/10 pb-4">
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-dark">
                        {article.category}
                      </span>
                      <span className="font-mono text-[10px] text-navy/50">
                        {article.readingTime}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-navy transition-colors group-hover:text-gold-dark">
                      <Link href={`/insights/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-navy/75">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-navy/10 pt-4">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-navy group-hover:text-gold-dark"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <FinalCtaSection />
    </>
  );
}
