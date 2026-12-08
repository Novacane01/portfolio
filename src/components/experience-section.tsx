"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/components/portfolio-provider";
import { SkillChip } from "@/components/skill-chip";
import { companies } from "@/data/experience";
import { companyMatchesSkills, roleMatchesSkills } from "@/lib/skills";
import type { Role } from "@/types/portfolio";

interface RoleDisclosureProps {
  role: Role;
  isExpanded: boolean;
  onToggle: () => void;
  hasSpotlight: boolean;
  isMatched: boolean;
  nested: boolean;
}

function RoleDisclosure({
  role,
  isExpanded,
  onToggle,
  hasSpotlight,
  isMatched,
  nested,
}: RoleDisclosureProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const update = () => setMeasuredHeight(el.offsetHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [role.highlights.length]);

  return (
    <div
      className={`${
        nested
          ? "border-t border-[var(--color-border-subtle)] pt-4 first:border-t-0 first:pt-0"
          : ""
      }`}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-base font-semibold text-[var(--color-text-primary)]">
              {role.title}
            </h4>
            {hasSpotlight && isMatched && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-accent-text)]">
                <Check className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
                <span>Matched</span>
              </span>
            )}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {role.summary}
          </p>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-2">
          <span className="font-mono-data text-xs text-[var(--color-text-muted)]">
            {role.timeframe}
          </span>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            aria-controls={`role-panel-${role.id}`}
            className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)] hover-surface"
          >
            <span>{isExpanded ? "Hide details" : "View highlights"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                isExpanded ? "rotate-180" : "rotate-0"
              }`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Measured-height interruptible expand/collapse */}
      <motion.div
        id={`role-panel-${role.id}`}
        initial={false}
        animate={{
          height: isExpanded ? measuredHeight : 0,
          opacity: isExpanded ? 1 : 0,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0.01 }
            : {
                duration: isExpanded ? 0.22 : 0.15,
                ease: [0.23, 1, 0.32, 1],
              }
        }
        style={{ overflow: "hidden" }}
        aria-hidden={!isExpanded}
      >
        <div ref={contentRef} className="pt-4">
          <ul className="space-y-2.5">
            {role.highlights.map((highlight) => (
              <li
                key={highlight.id}
                className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-solid)]"
                  aria-hidden="true"
                />
                <span>
                  {highlight.metric && (
                    <span className="font-mono-data mr-2 inline-block rounded-md border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-1.5 py-0.5 text-xs font-medium text-[var(--color-accent-text)]">
                      {highlight.metric}
                    </span>
                  )}
                  {highlight.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {role.skills.map((skill) => (
          <SkillChip key={`${role.id}-${skill}`} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const { activeSkills } = usePortfolio();
  const hasSpotlight = activeSkills.length > 0;

  const [manualExpanded, setManualExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const company of companies) {
      for (const role of company.roles) {
        initial[role.id] = Boolean(role.defaultExpanded);
      }
    }
    return initial;
  });

  const allExpanded = companies.every((c) => c.roles.every((r) => manualExpanded[r.id]));

  const toggleAllRoles = () => {
    const target = !allExpanded;
    const next: Record<string, boolean> = {};
    for (const company of companies) {
      for (const role of company.roles) {
        next[role.id] = target ? true : Boolean(role.defaultExpanded);
      }
    }
    setManualExpanded(next);
  };

  const toggleRole = (roleId: string) => {
    setManualExpanded((prev) => ({ ...prev, [roleId]: !prev[roleId] }));
  };

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-16 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="experience-heading"
            className="font-display text-3xl font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
          >
            Experience
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[var(--color-text-secondary)]">
            Click any skill tag to spotlight matching roles and projects across the page.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAllRoles}
          className="pressable rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--color-text-secondary)] hover-surface"
        >
          {allExpanded ? "Collapse older roles" : "Expand all roles"}
        </button>
      </div>

      <div className="mt-10 space-y-5">
        {companies.map((company) => {
          const companyMatches = companyMatchesSkills(company, activeSkills);
          const isDeemphasized = hasSpotlight && !companyMatches;

          return (
            <article
              key={company.id}
              className={`rounded-[16px] border p-5 transition-colors duration-200 sm:p-6 ${
                hasSpotlight && companyMatches
                  ? "border-[var(--color-accent-border)] bg-[var(--color-bg-elevated)]"
                  : isDeemphasized
                    ? "border-[var(--color-border-subtle)] bg-[var(--color-bg-muted)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)]"
              }`}
            >
              <header className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                    {company.name}
                  </h3>
                  <span className="text-sm text-[var(--color-text-muted)]">{company.location}</span>
                  {company.roles.length > 1 && (
                    <span className="font-mono-data text-xs text-[var(--color-text-muted)]">
                      · {company.roles.length} roles · {company.timeframe}
                    </span>
                  )}
                </div>

                {company.links && company.links.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {company.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${link.label} in a new tab`}
                        className="pressable inline-flex items-center gap-1 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-secondary)] hover-surface hover-link"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </header>

              <div className="space-y-5">
                {company.roles.map((role) => {
                  const matched = roleMatchesSkills(role, activeSkills);
                  // Auto-expand matching collapsed roles when Skill Spotlight is active
                  const expanded =
                    hasSpotlight && matched ? true : Boolean(manualExpanded[role.id]);

                  return (
                    <RoleDisclosure
                      key={role.id}
                      role={role}
                      isExpanded={expanded}
                      onToggle={() => toggleRole(role.id)}
                      hasSpotlight={hasSpotlight}
                      isMatched={matched}
                      nested={company.roles.length > 1}
                    />
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
