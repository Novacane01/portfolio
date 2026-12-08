"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { ProjectVisual } from "@/components/project-visual";
import { SkillChip } from "@/components/skill-chip";
import { caseStudies, experiments } from "@/data/projects";
import { matchesAnySkill } from "@/lib/skills";

export function ProjectsSection() {
  const { activeSkills } = usePortfolio();
  const hasSpotlight = activeSkills.length > 0;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--color-border-subtle)] py-16 sm:py-24"
    >
      <div>
        <h2
          id="projects-heading"
          className="font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
        >
          Selected Case Studies
        </h2>
        <p className="mt-2 max-w-2xl text-base text-[var(--color-text-secondary)]">
          Deep dives into architecture, edge performance, and interactive systems—followed by
          smaller technical experiments.
        </p>
      </div>

      {/* Featured Case Studies — asymmetric editorial layout (lead case study spans wide on lg) */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {caseStudies.map((study, index) => {
          const matched = matchesAnySkill(study.skills, activeSkills);
          const isLead = index === 0;
          const isDeemphasized = hasSpotlight && !matched;

          return (
            <article
              key={study.slug}
              className={`flex flex-col justify-between rounded-[16px] border p-5 transition-colors duration-200 sm:p-6 ${
                isLead ? "lg:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8" : ""
              } ${
                hasSpotlight && matched
                  ? "border-[var(--color-accent-border)] bg-[var(--color-bg-elevated)]"
                  : isDeemphasized
                    ? "border-[var(--color-border-subtle)] bg-[var(--color-bg-muted)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]"
              }`}
            >
              <div className={isLead ? "lg:col-span-5" : ""}>
                <ProjectVisual kind={study.visual} variant={isLead ? "featured" : "compact"} />
              </div>

              <div
                className={`mt-5 flex flex-col justify-between ${
                  isLead ? "lg:col-span-7 lg:mt-0" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                        {study.title}
                      </h3>
                      {hasSpotlight && matched && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent-text)]">
                          <Check className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
                          <span>Matched</span>
                        </span>
                      )}
                    </div>
                    <span className="font-mono-data text-xs text-[var(--color-text-muted)]">
                      {study.year}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-[var(--color-accent-text)]">
                    {study.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {study.summary}
                  </p>

                  {/* Concise quantified Highlights row */}
                  <dl className="mt-4 grid grid-cols-3 gap-2.5 border-y border-[var(--color-border-subtle)] py-3">
                    {study.highlights.map((item) => (
                      <div key={item.id}>
                        <dt className="font-mono-data text-xs font-semibold text-[var(--color-text-primary)]">
                          {item.metric}
                        </dt>
                        <dd className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[var(--color-text-muted)]">
                          {item.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-4 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {study.skills.map((skill) => (
                      <SkillChip key={`${study.slug}-${skill}`} skill={skill} />
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${study.slug}`}
                      aria-label={`Read ${study.title} case study`}
                      className="pressable inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--color-accent-solid)] px-4 py-2 text-sm font-medium text-[var(--color-accent-ink)] hover-accent-solid"
                    >
                      <span>Read case study</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Link>

                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${study.title} live demo`}
                        className="pressable inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-3.5 py-2 text-sm font-medium text-[var(--color-accent-text)] hover-accent-border"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    )}

                    <a
                      href={study.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${study.title} source on GitHub`}
                      className="pressable inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-3.5 py-2 text-sm text-[var(--color-text-secondary)] hover-surface"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Experiments — clean indexed rows instead of repetitive box cards */}
      <div className="mt-16">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
            Experiments &amp; Earlier Builds
          </h3>
          <span className="font-mono-data text-xs text-[var(--color-text-muted)]">
            {experiments.length} repositories
          </span>
        </div>

        <ul className="mt-5 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
          {experiments.map((exp) => {
            const matched = matchesAnySkill(exp.skills, activeSkills);
            const isDeemphasized = hasSpotlight && !matched;

            return (
              <li
                key={exp.id}
                className={`py-4 transition-colors duration-200 sm:py-5 ${
                  hasSpotlight && matched
                    ? "-mx-3 rounded-xl bg-[var(--color-bg-elevated)] px-3"
                    : isDeemphasized
                      ? "text-[var(--color-text-muted)]"
                      : ""
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="font-display text-base font-semibold text-[var(--color-text-primary)]">
                        {exp.title}
                      </h4>
                      <span className="font-mono-data text-xs text-[var(--color-text-muted)]">
                        {exp.year}
                      </span>
                      {hasSpotlight && matched && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent-text)]">
                          <Check className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
                          <span>Matched</span>
                        </span>
                      )}
                    </div>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {exp.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {exp.skills.map((skill) => (
                        <SkillChip key={`${exp.id}-${skill}`} skill={skill} />
                      ))}
                    </div>
                  </div>

                  <a
                    href={exp.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${exp.title} on GitHub`}
                    className="pressable inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3 py-2 text-xs font-medium text-[var(--color-text-primary)] hover-surface"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
