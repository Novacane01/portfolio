"use client";

import { Check } from "lucide-react";
import { usePortfolio } from "@/components/portfolio-provider";
import type { Skill } from "@/types/portfolio";

interface SkillChipProps {
  skill: Skill;
}

export function SkillChip({ skill }: SkillChipProps) {
  const { activeSkills, toggleSkill } = usePortfolio();
  const isActive = activeSkills.includes(skill);

  return (
    <button
      type="button"
      onClick={() => toggleSkill(skill)}
      aria-pressed={isActive}
      className={`pressable inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs leading-none whitespace-nowrap ${
        isActive
          ? "border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] font-medium text-[var(--color-accent-text)]"
          : "border-[var(--color-border-subtle)] bg-[var(--color-bg-muted)] text-[var(--color-text-secondary)] hover-surface"
      }`}
    >
      {isActive && <Check className="h-3 w-3 shrink-0" strokeWidth={2.25} aria-hidden="true" />}
      <span>{skill}</span>
    </button>
  );
}
