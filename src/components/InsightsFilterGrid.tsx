"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { InsightArticle, InsightCategory } from "@/lib/cms";
import { insightCategories } from "@/lib/cms";

interface InsightsFilterGridProps {
  articles: InsightArticle[];
}

export function InsightsFilterGrid({ articles }: InsightsFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    InsightCategory | "All"
  >("All");

  const filtered =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Bar */}
      <div
        className="flex flex-wrap gap-2 border-b border-navy/15 pb-8"
        role="tablist"
        aria-label="Filter perspectives by topic"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "All"}
          onClick={() => setSelectedCategory("All")}
          className={`border px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
            selectedCategory === "All"
              ? "border-navy bg-navy text-white"
              : "border-navy/20 bg-white text-navy/75 hover:border-navy hover:text-navy"
          }`}
        >
          All Perspectives
        </button>

        {insightCategories.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={`border px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                isSelected
                  ? "border-navy bg-navy text-white"
                  : "border-navy/20 bg-white text-navy/75 hover:border-navy hover:text-navy"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col justify-between border border-navy/15 bg-white p-7 transition-colors duration-300 hover:border-gold"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-navy/10 pb-4">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-gold-dark">
                  {article.category}
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] text-navy/50">
                  {article.readingTime}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-2xl font-medium leading-snug text-navy transition-colors group-hover:text-gold-dark">
                <Link href={`/insights/${article.slug}`}>{article.title}</Link>
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-navy/75">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-navy/10 pt-4">
              <time
                dateTime={article.datePublished}
                className="font-mono text-[11px] text-navy/50"
              >
                {new Date(article.datePublished).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>

              <Link
                href={`/insights/${article.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-navy transition-colors group-hover:text-gold-dark"
              >
                <span>Read Perspective</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
