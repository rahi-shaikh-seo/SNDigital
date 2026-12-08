import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllInsights, getInsightBySlug } from "@/lib/cms";
import { FinalCtaSection } from "@/components/FinalCtaSection";

interface InsightDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllInsights().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: InsightDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightDetailPage({
  params,
}: InsightDetailProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <article>
        <header className="border-b border-gold/20 bg-navy bg-grid-dark py-20 text-white lg:py-24">
          <div className="mx-auto max-w-4xl px-6 lg:px-10">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-gold hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Perspectives</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-gold">
              <span>{article.category}</span>
              <span className="text-white/25">·</span>
              <span className="text-ivory/70">{article.readingTime}</span>
              <span className="text-white/25">·</span>
              <time dateTime={article.datePublished} className="text-ivory/70">
                {new Date(article.datePublished).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.12] text-white sm:text-5xl">
              {article.title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-ivory/80">
              {article.excerpt}
            </p>

            <p className="mt-6 font-mono text-xs tracking-[0.14em] uppercase text-ivory/55">
              By {article.author}
            </p>
          </div>
        </header>

        <div className="bg-ivory py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <div className="space-y-6 border border-navy/15 bg-white p-8 sm:p-12">
              {article.content.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-base leading-[1.85] text-navy/85 sm:text-lg ${
                    index === 0
                      ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:font-medium first-letter:text-gold-dark"
                      : ""
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
