import Link from "next/link";
import { ArrowUpRight, MapPin, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/25 bg-navy text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <BrandMark variant="dark" showTagline />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/75">
              {siteConfig.promise}
            </p>
            <div className="mt-8 space-y-3 text-sm text-ivory/80">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>
                  {siteConfig.location.full}
                  <span className="block text-xs text-ivory/55">
                    {siteConfig.location.serviceReach}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-mono text-sm tracking-wide text-ivory transition-colors hover:text-gold"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MessageSquare
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ivory transition-colors hover:text-gold"
                >
                  <span>WhatsApp Executive Desk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold">
              Navigation
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {siteConfig.footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory/75 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Advisory Desk Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold">
              Connect
            </h2>
            <ul className="mt-5 space-y-3">
              {siteConfig.socialLinks.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-sm text-ivory/75 transition-colors hover:text-gold"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 border border-gold/25 bg-charcoal/80 p-5">
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-gold">
                Advisory Inquiries
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ivory/70">
                Strategy before execution. Schedule a confidential growth conversation with our leadership team.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-gold hover:text-gold-light"
              >
                <span>Start a Strategic Conversation</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.wordmark}. All rights reserved.{" "}
            <span className="hidden sm:inline">·</span>{" "}
            <span className="block sm:inline text-gold/80">
              {siteConfig.tagline}
            </span>
          </p>
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase">
            {siteConfig.location.full}
          </p>
        </div>
      </div>
    </footer>
  );
}
