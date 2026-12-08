import { companies } from "@/data/experience";
import { caseStudies, experiments } from "@/data/projects";
import type { Company, Role, Skill } from "@/types/portfolio";

export interface SkillSummary {
  skill: Skill;
  count: number;
}

export function getAllSkills(): SkillSummary[] {
  const counts = new Map<string, number>();

  for (const company of companies) {
    for (const role of company.roles) {
      for (const skill of role.skills) {
        counts.set(skill, (counts.get(skill) ?? 0) + 1);
      }
    }
  }

  for (const study of caseStudies) {
    for (const skill of study.skills) {
      counts.set(skill, (counts.get(skill) ?? 0) + 1);
    }
  }

  for (const exp of experiments) {
    for (const skill of exp.skills) {
      counts.set(skill, (counts.get(skill) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill));
}

/** OR matching: matches when ANY selected Skill is present */
export function matchesAnySkill(itemSkills: Skill[], activeSkills: Skill[]): boolean {
  if (activeSkills.length === 0) return true;
  return itemSkills.some((skill) => activeSkills.includes(skill));
}

export function roleMatchesSkills(role: Role, activeSkills: Skill[]): boolean {
  return matchesAnySkill(role.skills, activeSkills);
}

export function companyMatchesSkills(company: Company, activeSkills: Skill[]): boolean {
  if (activeSkills.length === 0) return true;
  return company.roles.some((role) => roleMatchesSkills(role, activeSkills));
}
