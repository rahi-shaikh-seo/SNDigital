interface PageHeroProps {
  eyebrow: string;
  headline: string;
  description: string;
}

export function PageHero({ eyebrow, headline, description }: PageHeroProps) {
  return (
    <section className="border-b border-gold/20 bg-navy bg-grid-dark py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.22em] uppercase text-gold">
              {eyebrow}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.35rem]">
            {headline}
          </h1>

          <p className="mt-6 text-base leading-relaxed text-ivory/80 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
