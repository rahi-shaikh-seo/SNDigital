import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { growthPillars } from "@/data/pillars";

interface PillarsShowcaseProps {
  detailed?: boolean;
}

export function PillarsShowcase({ detailed = false }: PillarsShowcaseProps) {
  return (
    <div className="divide-y divide-navy/15 border-y border-navy/15">
      {growthPillars.map((pillar) => (
        <article
          key={pillar.id}
          id={pillar.id}
          className="group grid gap-6 py-9 transition-colors duration-300 hover:bg-white/60 lg:grid-cols-12 lg:gap-10 lg:px-6 lg:py-11"
        >
          <div className="flex items-baseline gap-4 lg:col-span-4">
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-gold-dark">
              {pillar.number}
            </span>
            <h3 className="font-serif text-2xl font-medium text-navy transition-colors group-hover:text-gold-dark sm:text-3xl">
              {pillar.title}
            </h3>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-navy/80">
              {pillar.summary}
            </p>
            {detailed && (
              <>
                <p className="mt-4 text-sm leading-relaxed text-navy/70">
                  {pillar.strategicThesis}
                </p>
                <p className="mt-4 border-l-2 border-gold pl-4 text-xs leading-relaxed text-navy/75">
                  <span className="font-mono tracking-[0.14em] uppercase text-gold-dark">
                    Commercial Outcome:{" "}
                  </span>
                  {pillar.executiveOutcome}
                </p>
              </>
            )}
          </div>

          <div className="lg:col-span-3">
            {detailed ? (
              <ul className="space-y-2">
                {pillar.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-xs font-medium text-navy/75"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-2.5 shrink-0 bg-gold-dark"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex h-full items-start lg:justify-end">
                <Link
                  href={`/capabilities#${pillar.id}`}
                  className="inline-flex items-center gap-2 border border-navy/20 px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase text-navy transition-all duration-300 hover:border-navy hover:bg-navy hover:text-white"
                >
                  <span>Explore Capability</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
