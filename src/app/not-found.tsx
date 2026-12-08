import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[72vh] items-center bg-navy bg-grid-dark py-24 text-white">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <p className="font-mono text-xs tracking-[0.26em] uppercase text-gold">
          Error 404 · Page Not Found
        </p>

        <h1 className="mt-5 font-serif text-5xl font-medium tracking-tight text-white sm:text-6xl">
          The Strategy Exists. This Page Does Not.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/75">
          The page you requested may have been relocated or archived. Return to{" "}
          {siteConfig.name}&apos;s core practice areas or initiate a direct
          conversation with our team.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-gold bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-navy transition-colors hover:bg-transparent hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/capabilities"
            className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:border-gold hover:text-gold"
          >
            <span>Explore Capabilities</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-colors hover:border-gold hover:text-gold"
          >
            <span>Discuss Your Growth</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
