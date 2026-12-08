"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Search, Sun, X } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { companies } from "@/data/experience";
import { caseStudies, experiments } from "@/data/projects";
import { matchesAnySkill, roleMatchesSkills } from "@/lib/skills";

const NAV_ITEMS = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme, activeSkills, toggleSkill, clearSkills, openCommand } = usePortfolio();

  const isHome = pathname === "/";
  const hasSpotlight = isHome && activeSkills.length > 0;

  const matchedRolesCount = hasSpotlight
    ? companies.reduce(
        (sum, company) =>
          sum + company.roles.filter((role) => roleMatchesSkills(role, activeSkills)).length,
        0
      )
    : 0;

  const matchedProjectsCount = hasSpotlight
    ? caseStudies.filter((s) => matchesAnySkill(s.skills, activeSkills)).length +
      experiments.filter((e) => matchesAnySkill(e.skills, activeSkills)).length
    : 0;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--color-accent-solid)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-accent-ink)]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--color-border-subtle)] bg-[color-mix(in_oklab,var(--color-bg-canvas)_88%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="font-display text-base font-semibold tracking-[-0.02em] text-[var(--color-text-primary)] hover-link"
          >
            William Mbionwu
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[var(--color-text-secondary)] transition-colors duration-150 hover-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommand}
              aria-label="Open command palette"
              className="pressable inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3 text-sm text-[var(--color-text-secondary)] hover-surface"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="font-mono-data hidden rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-1.5 py-0.5 text-[11px] text-[var(--color-text-muted)] sm:inline-block">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="pressable inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover-surface"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Skill Spotlight bar — revealed progressively only when Skills are active */}
        {hasSpotlight && (
          <div className="hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] sm:block">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-2.5 sm:px-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[var(--color-text-secondary)]">
                  Spotlight (any match):
                </span>
                {activeSkills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    aria-label={`Remove ${skill} from spotlight`}
                    className="pressable inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-2.5 py-1 text-xs font-medium text-[var(--color-accent-text)]"
                  >
                    <span>{skill}</span>
                    <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono-data text-xs text-[var(--color-text-muted)]">
                  {matchedRolesCount} {matchedRolesCount === 1 ? "role" : "roles"} ·{" "}
                  {matchedProjectsCount} {matchedProjectsCount === 1 ? "project" : "projects"}
                </span>
                <button
                  type="button"
                  onClick={clearSkills}
                  className="pressable rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-primary)] hover-surface"
                >
                  Clear spotlight
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Skill Spotlight dock — avoids double-stacking top sticky bars on narrow screens */}
      {hasSpotlight && (
        <div
          className="fixed inset-x-4 z-40 sm:hidden"
          style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
        >
          <div
            className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--color-accent-border)] bg-[var(--color-bg-elevated)] px-3.5 py-2.5"
            style={{ boxShadow: "var(--shadow-elevated)" }}
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[var(--color-accent-text)]">
                Spotlight: {activeSkills.join(", ")}
              </p>
              <p className="font-mono-data text-[11px] text-[var(--color-text-muted)]">
                {matchedRolesCount} {matchedRolesCount === 1 ? "role" : "roles"} ·{" "}
                {matchedProjectsCount} {matchedProjectsCount === 1 ? "project" : "projects"}
              </p>
            </div>
            <button
              type="button"
              onClick={clearSkills}
              className="pressable shrink-0 rounded-xl bg-[var(--color-accent-solid)] px-3 py-1.5 text-xs font-medium text-[var(--color-accent-ink)]"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </>
  );
}
