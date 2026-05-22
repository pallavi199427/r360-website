export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className = ""
}) {
  return (
    <section className={`section-anchor px-4 py-8 md:px-6 md:py-10 lg:px-8 lg:py-12 ${className}`} id={id}>
      <div className="mx-auto max-w-7xl">
        {(eyebrow || title || description) ? (
          <div className="mb-6 max-w-3xl md:mb-10">
            {eyebrow ? (
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--blue)]">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="text-3xl font-semibold leading-tight text-[var(--navy)] md:text-5xl">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--muted)] md:text-lg">
                {description}
              </p>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
