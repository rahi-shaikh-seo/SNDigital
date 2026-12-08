import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandMarkProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  variant = "dark",
  showTagline = false,
  className = "",
}: BrandMarkProps) {
  const isLightOnDark = variant === "dark";
  const primaryColor = isLightOnDark ? "#FFFFFF" : "#101827";
  const accentColor = isLightOnDark ? "#C6A45B" : "#A68540";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${className}`}
      aria-label={`${siteConfig.name} — ${siteConfig.tagline}`}
    >
      {/* Recolored SN Digital geometric monogram */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-[1.03] sm:h-10 sm:w-10"
      >
        {/* Primary left bracket + bottom-left upward diagonal */}
        <path
          d="M52 10H10V90H17L47 60L39.5 52.5L21 71V21H52V10Z"
          fill={primaryColor}
        />
        {/* Primary center down-right diagonal ribbon */}
        <path
          d="M25 31H39L73 65H59L25 31Z"
          fill={primaryColor}
        />
        {/* Champagne Gold right bracket + top-right downward diagonal */}
        <path
          d="M48 79H79V26L59 46L51.5 38.5L80 10H90V90H48V79Z"
          fill={accentColor}
        />
      </svg>

      {/* Vertical hairline divider matching uploaded lockup */}
      <span
        aria-hidden="true"
        className={`h-8 w-px shrink-0 transition-colors duration-300 ${
          isLightOnDark
            ? "bg-gold/55 group-hover:bg-gold"
            : "bg-navy/25 group-hover:bg-gold-dark"
        }`}
      />

      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5 text-xl tracking-tight sm:text-[1.35rem]">
          <span
            className={`font-sans font-bold tracking-[0.02em] ${
              isLightOnDark ? "text-white" : "text-navy"
            }`}
          >
            SN
          </span>
          <span
            className={`font-sans font-light tracking-[0.02em] ${
              isLightOnDark ? "text-gold" : "text-gold-dark"
            }`}
          >
            Digital
          </span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] tracking-[0.12em] font-normal ${
              isLightOnDark ? "text-ivory/80" : "text-navy/70"
            }`}
          >
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
