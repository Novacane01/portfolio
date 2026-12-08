import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { CopyEmailButton } from "@/components/copy-email-button";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroStage } from "@/components/hero-stage";
import { ProjectsSection } from "@/components/projects-section";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="grid min-h-[min(calc(100svh-4rem),46rem)] grid-cols-1 items-center gap-10 py-10 sm:py-16 lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-6">
          <h1
            id="hero-heading"
            className="font-display text-4xl font-semibold tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
          >
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            {profile.positioning}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="pressable inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--color-accent-solid)] px-4 py-2.5 text-sm font-medium text-[var(--color-accent-ink)] hover-accent-solid"
            >
              <span>Explore case studies</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>

            <CopyEmailButton email={profile.email} variant="secondary" />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--color-border-subtle)] pt-5 text-sm text-[var(--color-text-muted)]">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open William Mbionwu's GitHub profile"
              className="inline-flex items-center gap-1 text-[var(--color-text-secondary)] hover-link"
            >
              <span>github.com/Novacane01</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open William Mbionwu's LinkedIn profile"
              className="inline-flex items-center gap-1 text-[var(--color-text-secondary)] hover-link"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
            <span>{profile.location}</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroStage />
        </div>
      </section>

      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}
