import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { caseStudies } from "@/data/projects";
import type { CaseStudyMeta } from "@/types/portfolio";

const CASE_STUDIES_DIR = path.join(process.cwd(), "content", "case-studies");

export interface CaseStudyDocument {
  meta: CaseStudyMeta;
  source: string;
}

export function getAllCaseStudySlugs(): string[] {
  return caseStudies.map((study) => study.slug);
}

export function getCaseStudyBySlug(slug: string): CaseStudyDocument | null {
  const meta = caseStudies.find((study) => study.slug === slug);
  if (!meta) return null;

  const filePath = path.join(CASE_STUDIES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { content } = matter(raw);

  return {
    meta,
    source: content,
  };
}
