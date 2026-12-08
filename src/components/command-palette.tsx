"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Compass,
  Copy,
  FileText,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import { profile } from "@/data/profile";
import { caseStudies } from "@/data/projects";
import { getAllSkills } from "@/lib/skills";

interface CommandItem {
  id: string;
  group: "Navigate" | "Case Studies" | "Spotlight by Skill" | "Actions";
  label: string;
  hint?: string;
  keywords: string;
  active?: boolean;
  onSelect: () => void;
}

export function CommandPalette() {
  const {
    commandOpen,
    closeCommand,
    theme,
    toggleTheme,
    activeSkills,
    toggleSkill,
    clearSkills,
    announce,
  } = usePortfolio();

  const router = useRouter();
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const allSkills = useMemo(() => getAllSkills().slice(0, 10), []);

  const items = useMemo<CommandItem[]>(() => {
    const navigateToSection = (hash: string) => {
      closeCommand();
      if (pathname === "/") {
        const el = document.querySelector(hash);
        el?.scrollIntoView();
      } else {
        router.push(`/${hash}`);
      }
    };

    const copyEmail = async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
      } catch {
        // Fallback ignored if clipboard unavailable
      }
      announce(`Copied ${profile.email} to clipboard.`);
      closeCommand();
    };

    const list: CommandItem[] = [
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Experience",
        hint: "Companies & Roles",
        keywords: "work history jobs ubisoft arenanet amazon experience",
        onSelect: () => navigateToSection("#experience"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Selected Case Studies & Experiments",
        hint: "Projects",
        keywords: "projects portfolio builds experiments",
        onSelect: () => navigateToSection("#projects"),
      },
      {
        id: "nav-education",
        group: "Navigate",
        label: "Education",
        hint: "Centrale Nantes · UF",
        keywords: "education degrees centrale nantes university of florida",
        onSelect: () => navigateToSection("#education"),
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact",
        hint: profile.email,
        keywords: "contact email github linkedin reach out",
        onSelect: () => navigateToSection("#contact"),
      },
      ...caseStudies.map((study) => ({
        id: `study-${study.slug}`,
        group: "Case Studies" as const,
        label: study.title,
        hint: study.year,
        keywords: `${study.title} ${study.subtitle} ${study.skills.join(" ")}`,
        onSelect: () => {
          closeCommand();
          router.push(`/projects/${study.slug}`);
        },
      })),
      ...allSkills.map(({ skill, count }) => ({
        id: `skill-${skill}`,
        group: "Spotlight by Skill" as const,
        label: skill,
        hint: `${count} ${count === 1 ? "item" : "items"}`,
        keywords: `skill filter spotlight ${skill}`,
        active: activeSkills.includes(skill),
        onSelect: () => {
          toggleSkill(skill);
          closeCommand();
          if (pathname !== "/") {
            router.push("/#experience");
          }
        },
      })),
      {
        id: "action-copy-email",
        group: "Actions",
        label: `Copy email (${profile.email})`,
        keywords: "copy email mail contact",
        onSelect: copyEmail,
      },
      {
        id: "action-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        keywords: "theme dark light mode appearance",
        onSelect: () => {
          toggleTheme();
          closeCommand();
        },
      },
    ];

    if (activeSkills.length > 0) {
      list.push({
        id: "action-clear-spotlight",
        group: "Actions",
        label: "Clear active skill spotlight",
        hint: activeSkills.join(", "),
        keywords: "clear reset filter spotlight",
        onSelect: () => {
          clearSkills();
          closeCommand();
        },
      });
    }

    return list;
  }, [
    activeSkills,
    allSkills,
    announce,
    clearSkills,
    closeCommand,
    pathname,
    router,
    theme,
    toggleSkill,
    toggleTheme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  // Open / close native modal <dialog> immediately with ZERO open animation
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (commandOpen) {
      setQuery("");
      setSelectedIndex(0);
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [commandOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
      );
    } else if (event.key === "Enter" && filtered[selectedIndex]) {
      event.preventDefault();
      filtered[selectedIndex].onSelect();
    }
  };

  const groups = useMemo(() => {
    const map = new Map<CommandItem["group"], { item: CommandItem; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const bucket = map.get(item.group) ?? [];
      bucket.push({ item, flatIndex });
      map.set(item.group, bucket);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const activeDescendantId = filtered[selectedIndex]
    ? `cmd-opt-${filtered[selectedIndex].id}`
    : undefined;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onCancel={(event) => {
        event.preventDefault();
        closeCommand();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          closeCommand();
        }
      }}
      className="m-auto w-[min(92vw,36rem)] overflow-hidden rounded-[18px] border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] p-0 text-[var(--color-text-primary)] backdrop:bg-[var(--color-backdrop)]"
      style={{ boxShadow: "var(--shadow-elevated)" }}
    >
      <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] px-4 py-3">
        <Search
          className="h-4 w-4 shrink-0 text-[var(--color-text-muted)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <label htmlFor="command-palette-input" className="sr-only">
          Search sections, case studies, skills, and actions
        </label>
        <input
          ref={inputRef}
          id="command-palette-input"
          type="text"
          role="combobox"
          aria-expanded={commandOpen}
          aria-controls="command-palette-listbox"
          aria-activedescendant={activeDescendantId}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Jump to a project, skill, or action…"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-base text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none sm:text-sm"
        />
        <button
          type="button"
          onClick={closeCommand}
          aria-label="Close command palette"
          className="pressable inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover-surface"
        >
          <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div
        id="command-palette-listbox"
        role="listbox"
        aria-label="Command results"
        className="max-h-[min(60svh,24rem)] overflow-y-auto overscroll-contain p-2"
      >
        {filtered.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              No matching commands for &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="pressable mt-3 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover-surface"
            >
              Clear search
            </button>
          </div>
        ) : (
          groups.map(([groupName, entries]) => (
            <div key={groupName} className="mb-2 last:mb-0">
              <div className="px-2.5 py-1.5 text-[11px] font-medium tracking-[0.04em] text-[var(--color-text-muted)] uppercase">
                {groupName}
              </div>
              <div className="space-y-0.5">
                {entries.map(({ item, flatIndex }) => {
                  const isSelected = flatIndex === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      id={`cmd-opt-${item.id}`}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setSelectedIndex(flatIndex)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${
                        isSelected
                          ? "bg-[var(--color-accent-tint)] text-[var(--color-text-primary)]"
                          : "text-[var(--color-text-secondary)]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <CommandIcon item={item} theme={theme} />
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        {item.active && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-accent-border)] px-2 py-0.5 text-[11px] text-[var(--color-accent-text)]">
                            <Check className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
                            <span>Active</span>
                          </span>
                        )}
                        {item.hint && (
                          <span className="font-mono-data text-xs text-[var(--color-text-muted)]">
                            {item.hint}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-4 py-2 text-[11px] text-[var(--color-text-muted)]">
        <span className="font-mono-data">↑↓ Navigate · Enter Select</span>
        <span className="font-mono-data">Esc Close</span>
      </div>
    </dialog>
  );
}

function CommandIcon({ item, theme }: { item: CommandItem; theme: "dark" | "light" }) {
  const cls = "h-4 w-4 shrink-0 text-[var(--color-accent-text)]";
  if (item.id === "action-copy-email") return <Copy className={cls} strokeWidth={1.75} aria-hidden="true" />;
  if (item.id === "action-theme") {
    return theme === "dark" ? (
      <Sun className={cls} strokeWidth={1.75} aria-hidden="true" />
    ) : (
      <Moon className={cls} strokeWidth={1.75} aria-hidden="true" />
    );
  }
  if (item.group === "Case Studies") return <FileText className={cls} strokeWidth={1.75} aria-hidden="true" />;
  if (item.group === "Spotlight by Skill") return <Sparkles className={cls} strokeWidth={1.75} aria-hidden="true" />;
  if (item.group === "Navigate") return <Compass className={cls} strokeWidth={1.75} aria-hidden="true" />;
  return <ArrowRight className={cls} strokeWidth={1.75} aria-hidden="true" />;
}
