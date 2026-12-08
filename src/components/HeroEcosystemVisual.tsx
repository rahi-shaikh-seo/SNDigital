"use client";

import Image from "next/image";
import { useState } from "react";

const ecosystemNodes = [
  {
    code: "01",
    label: "Growth Strategy",
    metric: "Market & Category Architecture",
  },
  {
    code: "02",
    label: "Demand Generation",
    metric: "Qualified Pipeline Systems",
  },
  {
    code: "03",
    label: "Search & AI Visibility",
    metric: "Compounding Discovery Moat",
  },
  {
    code: "04",
    label: "Performance Marketing",
    metric: "Attribution-Governed Scale",
  },
  {
    code: "05",
    label: "Digital Experience",
    metric: "Executive Brand Authority",
  },
];

export function HeroEcosystemVisual() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative border border-gold/25 bg-charcoal p-4 sm:p-5">
      {/* Architectural corner markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l border-gold"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t border-r border-gold"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b border-l border-gold"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b border-r border-gold"
      />

      {/* Top telemetry bar */}
      <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold">
          Connected Growth Ecosystem
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ivory/55">
          SN · Architecture
        </span>
      </div>

      {/* Bespoke generated architectural data visual */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-navy">
        <Image
          src="/images/hero-ecosystem.jpg"
          alt="Abstract architectural sculpture representing connected digital ecosystems, data intelligence, and strategic business expansion"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 540px"
          className="object-cover object-center opacity-95 transition-transform duration-700 hover:scale-[1.02]"
        />

        {/* Subtle geometric coordinate SVG overlay */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          viewBox="0 0 400 300"
          fill="none"
          aria-hidden="true"
        >
          <line x1="0" y1="60" x2="400" y2="60" stroke="#C6A45B" strokeWidth="0.4" strokeDasharray="3 5" />
          <line x1="0" y1="240" x2="400" y2="240" stroke="#C6A45B" strokeWidth="0.4" strokeDasharray="3 5" />
          <line x1="80" y1="0" x2="80" y2="300" stroke="#C6A45B" strokeWidth="0.4" strokeDasharray="3 5" />
          <line x1="320" y1="0" x2="320" y2="300" stroke="#C6A45B" strokeWidth="0.4" strokeDasharray="3 5" />
          <circle cx="80" cy="60" r="2.5" fill="#C6A45B" />
          <circle cx="320" cy="240" r="2.5" fill="#C6A45B" />
        </svg>

        {/* Bottom integrated readout */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/85 to-transparent p-4 pt-10">
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold">
            Pillar {ecosystemNodes[activeIndex].code} ·{" "}
            {ecosystemNodes[activeIndex].label}
          </p>
          <p className="mt-1 font-serif text-lg text-white">
            {ecosystemNodes[activeIndex].metric}
          </p>
        </div>
      </div>

      {/* Interactive pillar alignment selector */}
      <div
        className="mt-4 grid grid-cols-5 gap-1.5"
        role="tablist"
        aria-label="Connected growth ecosystem nodes"
      >
        {ecosystemNodes.map((node, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={node.code}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`border px-2 py-2.5 text-left transition-all duration-200 ${
                isSelected
                  ? "border-gold bg-gold/15 text-white"
                  : "border-white/10 bg-navy/60 text-ivory/65 hover:border-gold/40 hover:text-ivory"
              }`}
            >
              <span
                className={`block font-mono text-[10px] ${
                  isSelected ? "text-gold" : "text-ivory/45"
                }`}
              >
                {node.code}
              </span>
              <span className="mt-0.5 block truncate text-[11px] font-medium">
                {node.label.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
