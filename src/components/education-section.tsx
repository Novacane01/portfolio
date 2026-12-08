import { educationEntries } from "@/data/education";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-[var(--color-border-subtle)] py-16 sm:py-24"
    >
      <h2
        id="education-heading"
        className="font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
      >
        Education
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {educationEntries.map((entry) => (
          <article
            key={entry.id}
            className="rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                {entry.institution}
              </h3>
              <span className="font-mono-data text-xs text-[var(--color-text-muted)]">
                {entry.timeframe}
              </span>
            </div>

            <p className="mt-1.5 text-sm font-medium text-[var(--color-accent-text)]">
              {entry.credential}
            </p>
            {entry.specialization && (
              <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                {entry.specialization} · {entry.location}
              </p>
            )}

            <ul className="mt-4 space-y-2.5 border-t border-[var(--color-border-subtle)] pt-4">
              {entry.highlights.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-solid)]"
                    aria-hidden="true"
                  />
                  <span>
                    {item.metric && (
                      <span className="font-mono-data mr-2 inline-block rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-1.5 py-0.5 text-xs font-medium text-[var(--color-accent-text)]">
                        {item.metric}
                      </span>
                    )}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
