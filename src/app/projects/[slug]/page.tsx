import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { caseStudyMdxComponents } from "@/components/mdx/case-study-blocks";
import { profile } from "@/data/profile";
import { caseStudies } from "@/data/projects";
import { getAllCaseStudySlugs, getCaseStudyBySlug } from "@/lib/case-studies";

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getCaseStudyBySlug(slug);
  if (!doc) {
    return { title: `Case Study Not Found — ${profile.name}` };
  }
  return {
    title: `${doc.meta.title} — ${profile.name}`,
    description: doc.meta.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getCaseStudyBySlug(slug);

  if (!doc) {
    notFound();
  }

  const currentIndex = caseStudies.findIndex((s) => s.slug === slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <article className="py-10 sm:py-16">
      <Link
        href="/#projects"
        className="pressable inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--color-text-secondary)] hover-surface"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        <span>Back to portfolio</span>
      </Link>

      <header className="mt-8 border-b border-[var(--color-border-subtle)] pb-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl">
            {doc.meta.title}
          </h1>
          <span className="font-mono-data text-sm text-[var(--color-text-muted)]">
            {doc.meta.year}
          </span>
        </div>

        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)]">
          {doc.meta.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--color-text-muted)]">
              {doc.meta.roleContext}
            </span>
            <span className="text-[var(--color-border-strong)]" aria-hidden="true">
              ·
            </span>
            {doc.meta.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] px-2.5 py-0.5 text-xs text-[var(--color-text-secondary)]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {doc.meta.liveUrl && (
              <a
                href={doc.meta.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${doc.meta.title} live demo`}
                className="pressable inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[var(--color-accent-solid)] px-4 py-2 text-sm font-medium text-[var(--color-accent-ink)] hover-accent-solid"
              >
                <span>Open live demo</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}

            <a
              href={doc.meta.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${doc.meta.title} source repository on GitHub`}
              className={`pressable inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium ${
                doc.meta.liveUrl
                  ? "border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] hover-surface"
                  : "bg-[var(--color-accent-solid)] text-[var(--color-accent-ink)] hover-accent-solid"
              }`}
            >
              <span>View source on GitHub</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <div className="case-prose mx-auto mt-8 max-w-none">
        <MDXRemote
          source={doc.source}
          components={caseStudyMdxComponents}
          options={{
            blockJS: false,
            mdxOptions: {
              remarkPlugins: [remarkGfm],
            },
          }}
        />
      </div>

      {nextStudy && nextStudy.slug !== doc.meta.slug && (
        <nav
          aria-label="Next case study"
          className="mt-16 border-t border-[var(--color-border-subtle)] pt-8"
        >
          <Link
            href={`/projects/${nextStudy.slug}`}
            className="pressable group flex items-center justify-between gap-4 rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5 hover-surface sm:p-6"
          >
            <div>
              <p className="text-xs font-medium text-[var(--color-text-muted)]">Next case study</p>
              <p className="font-display mt-1 text-xl font-semibold text-[var(--color-text-primary)]">
                {nextStudy.title}
              </p>
              <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                {nextStudy.subtitle}
              </p>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[var(--color-accent-text)] transition-transform duration-150 group-hover:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </nav>
      )}
    </article>
  );
}
