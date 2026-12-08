"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { growthFramework } from "@/data/framework";

export function GrowthFrameworkInteractive() {
  const [activeStep, setActiveStep] = useState(0);
  const current = growthFramework[activeStep];

  return (
    <div className="mt-14">
      {/* Horizontal Desktop Architectural Progression */}
      <div
        className="grid grid-cols-2 gap-px border border-gold/25 bg-gold/25 sm:grid-cols-3 lg:grid-cols-6"
        role="tablist"
        aria-label="SN Growth Framework stages"
      >
        {growthFramework.map((stage, index) => {
          const isActive = index === activeStep;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`framework-panel-${stage.step}`}
              id={`framework-tab-${stage.step}`}
              onClick={() => setActiveStep(index)}
              className={`group relative flex flex-col justify-between p-5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold ${
                isActive
                  ? "bg-navy text-white"
                  : "bg-charcoal text-ivory/75 hover:bg-navy/70 hover:text-white"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gold"
                />
              )}
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs tracking-[0.18em] ${
                    isActive ? "text-gold" : "text-gold/60 group-hover:text-gold"
                  }`}
                >
                  {stage.step}
                </span>
                <ArrowRight
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    isActive
                      ? "translate-x-0 text-gold"
                      : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-6">
                <span className="font-serif text-xl font-medium tracking-wide">
                  {stage.name}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Readout */}
      <div
        id={`framework-panel-${current.step}`}
        role="tabpanel"
        aria-labelledby={`framework-tab-${current.step}`}
        className="border-x border-b border-gold/25 bg-charcoal/90 p-7 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold">
                Stage {current.step} · SN Growth Framework
              </span>
            </div>
            <h3 className="mt-3 font-serif text-2xl font-medium text-white sm:text-3xl">
              {current.name} — {current.summary}
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
              {current.focus}
            </p>
          </div>

          <div className="border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-gold">
              Key Strategic Deliverables
            </p>
            <ul className="mt-4 space-y-3">
              {current.keyOutputs.map((output) => (
                <li
                  key={output}
                  className="flex items-start gap-3 text-sm text-ivory/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-4 shrink-0 bg-gold"
                  />
                  <span>{output}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
