import Link from "next/link";
import { ArrowUpRight, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-gold/25 bg-navy bg-grid-dark py-24 text-white lg:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
        <div className="inline-flex items-center gap-3">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-gold">
            Strategic Partnership
          </span>
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
        </div>

        <h2 className="mt-6 font-serif text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-6xl">
          Let&apos;s Build What&apos;s Next.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          Every ambitious business has another level of growth ahead. Let&apos;s
          identify the opportunity and build the strategy to reach it.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="group inline-flex w-full items-center justify-center gap-2.5 border border-gold bg-gold px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-navy transition-all duration-300 hover:bg-transparent hover:text-gold sm:w-auto"
          >
            <span>Start a Strategic Conversation</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex w-full items-center justify-center gap-2.5 border border-white/25 px-8 py-4 font-mono text-xs tracking-[0.16em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold sm:w-auto"
          >
            <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center">
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-ivory/65 transition-colors hover:text-gold"
          >
            <MessageSquare className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Or connect directly via WhatsApp Advisory Desk</span>
          </a>
        </div>
      </div>
    </section>
  );
}
