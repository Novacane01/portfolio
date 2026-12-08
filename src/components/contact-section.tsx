import { ArrowUpRight } from "lucide-react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { profile } from "@/data/profile";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--color-border-subtle)] py-16 sm:py-24"
    >
      <div className="rounded-[20px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="contact-heading"
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
            >
              Get in touch
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)]">
              Interested in ML R&amp;D, physics simulation, gameplay systems, or performance-critical
              engineering roles. Reach out directly by email or connect on GitHub and LinkedIn.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CopyEmailButton email={profile.email} variant="primary" />

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open William Mbionwu's GitHub profile"
                className="pressable inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] hover-surface"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open William Mbionwu's LinkedIn profile"
                className="pressable inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] hover-surface"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-4 border-t border-[var(--color-border-subtle)] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[var(--color-text-muted)] uppercase">
                Location
              </h3>
              <p className="mt-1 text-sm text-[var(--color-text-primary)]">{profile.location}</p>
            </div>
            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[var(--color-text-muted)] uppercase">
                Spoken Languages
              </h3>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {profile.spokenLanguages.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 pb-8 text-xs text-[var(--color-text-muted)]">
        <p>© 2026 {profile.name}</p>
        <p className="font-mono-data">Press ⌘K / Ctrl+K anytime to navigate</p>
      </footer>
    </section>
  );
}
