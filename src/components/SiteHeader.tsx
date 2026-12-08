"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandMark } from "./BrandMark";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-gold/20 bg-navy/95 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.22)]"
          : "border-b border-white/10 bg-navy"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <BrandMark variant="dark" showTagline />

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 xl:gap-9 lg:flex">
          {siteConfig.headerNav.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-200 ${
                  isActive
                    ? "text-gold"
                    : "text-ivory/80 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-gold"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={siteConfig.contact.phoneHref}
            className="hidden items-center gap-2 font-mono text-xs tracking-wider text-ivory/75 transition-colors hover:text-gold xl:inline-flex"
            aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{siteConfig.contact.phoneDisplay}</span>
          </a>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 border border-gold bg-gold px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-navy transition-all duration-300 hover:bg-transparent hover:text-gold"
          >
            <span>Discuss Your Growth</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Full-Screen Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-gold/20 bg-navy px-6 py-8 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
            <Link
              href="/"
              className={`py-4 font-serif text-2xl tracking-wide ${
                pathname === "/" ? "text-gold" : "text-white"
              }`}
            >
              Home
            </Link>
            {siteConfig.headerNav.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-4 font-serif text-2xl tracking-wide ${
                    isActive ? "text-gold" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 space-y-4 border-t border-gold/20 pt-6">
            <p className="text-xs tracking-[0.18em] uppercase text-gold">
              {siteConfig.eyebrowLocation}
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-gold bg-gold px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-navy"
              >
                <span>Start a Strategic Conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-3 font-mono text-xs text-ivory"
                >
                  <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Call Direct</span>
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-3 text-xs tracking-[0.12em] uppercase text-ivory"
                >
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
