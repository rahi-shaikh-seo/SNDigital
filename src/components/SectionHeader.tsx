interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  headline,
  description,
  theme = "light",
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        <span
          className={`font-mono text-[11px] font-medium tracking-[0.22em] uppercase ${
            isDark ? "text-gold" : "text-gold-dark"
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`mt-4 font-serif text-3xl font-medium leading-[1.14] tracking-[-0.015em] sm:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {headline}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-ivory/75" : "text-navy/75"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
