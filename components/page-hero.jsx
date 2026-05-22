import Link from "next/link";

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  stats = [],
  aside,
  variant = "default"
}) {
  const variants = {
    default: "lg:grid-cols-[0.92fr_1.08fr]",
    editorial: "lg:grid-cols-[0.94fr_1.06fr]",
    spotlight: "lg:grid-cols-[1fr_0.9fr]",
    centered: "lg:grid-cols-[1fr_0.85fr]"
  };

  return (
    <section className="px-4 pb-8 pt-8 md:px-6 lg:px-8">
      <div className={`hero-glow hero-panel mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[40px] border border-white/70 px-6 py-8 md:px-8 md:py-10 xl:px-10 ${variants[variant] || variants.default}`}>
        <div className="space-y-6">
          <div className="space-y-4">
            <p className="eyebrow-chip inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--blue)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--emerald)]" />
              {eyebrow}
            </p>
            <h1 className={`hero-kicker max-w-3xl font-semibold leading-[0.98] text-[var(--navy)] ${
              variant === "editorial"
                ? "text-4xl md:text-5xl xl:text-[56px]"
                : variant === "spotlight"
                  ? "text-4xl md:text-5xl xl:text-[56px]"
                  : "text-4xl md:text-5xl xl:text-6xl"
            }`}>
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[var(--muted)] md:text-[18px]">
              {description}
            </p>
          </div>

          {(primaryCta || secondaryCta) ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              {primaryCta ? (
                <Link
                  className="btn btn-primary"
                  href={primaryCta.href}
                >
                  {primaryCta.label}
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link
                  className="btn btn-secondary"
                  href={secondaryCta.href}
                >
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          ) : null}

          {stats.length ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {stats.map((item) => (
                <div className="rounded-[20px] border border-[rgba(15,23,42,0.06)] bg-white px-4 py-3 shadow-[0_12px_30px_rgba(17,28,68,0.05)]" key={item.label}>
                  <p className="text-xl font-semibold text-[var(--navy)]">{item.value}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.label}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className={`flex items-center justify-center ${variant === "editorial" ? "lg:justify-end" : ""}`}>
          {aside}
        </div>
      </div>
    </section>
  );
}
