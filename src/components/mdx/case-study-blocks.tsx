import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import type { ProjectVisualKind } from "@/types/portfolio";

interface HeroFrameProps {
  visual?: ProjectVisualKind;
  src?: string;
  videoSrc?: string;
  poster?: string;
  alt?: string;
  caption?: string;
  fit?: "cover" | "contain";
  surface?: "dark" | "light" | "auto";
}

export function HeroFrame({
  visual,
  src,
  videoSrc,
  poster,
  alt = "",
  caption,
  fit = "cover",
  surface = "auto",
}: HeroFrameProps) {
  const surfaceBg =
    surface === "dark"
      ? "bg-[#080706]"
      : surface === "light"
        ? "bg-[#ffffff]"
        : "bg-[var(--color-bg-muted)]";

  return (
    <figure className="my-8 rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-2.5 sm:p-3">
      {videoSrc ? (
        <div
          className={`relative aspect-[16/9] w-full overflow-hidden rounded-[10px] ${surfaceBg}`}
          style={{ outline: "1px solid var(--color-media-outline)", outlineOffset: "-1px" }}
        >
          <video
            src={videoSrc}
            poster={poster}
            controls
            playsInline
            muted
            loop
            preload="metadata"
            aria-label={alt || caption || "Project demo video"}
            className="h-full w-full object-contain"
          />
        </div>
      ) : src ? (
        <div
          className={`relative w-full overflow-hidden rounded-[10px] ${surfaceBg}`}
          style={{ outline: "1px solid var(--color-media-outline)", outlineOffset: "-1px" }}
        >
          <Image
            src={src}
            alt={alt}
            width={1920}
            height={1080}
            priority
            sizes="(max-width: 768px) 100vw, 1080px"
            className={
              fit === "contain"
                ? "block h-auto max-h-[38rem] w-full object-contain p-3 sm:p-5"
                : "block h-auto w-full object-contain"
            }
          />
        </div>
      ) : visual ? (
        <div
          className="overflow-hidden rounded-[10px]"
          style={{ outline: "1px solid var(--color-media-outline)", outlineOffset: "-1px" }}
        >
          <ProjectVisual kind={visual} variant="featured" />
        </div>
      ) : null}
      {caption && (
        <figcaption className="px-2 pt-3 pb-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

interface MetricItem {
  label: string;
  value: string;
  detail: string;
}

export function MetricStrip({ items }: { items: MetricItem[] }) {
  return (
    <dl className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-[14px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4"
        >
          <dt className="text-xs font-medium text-[var(--color-text-muted)]">{item.label}</dt>
          <dd className="font-mono-data mt-1.5 text-lg font-semibold text-[var(--color-accent-text)]">
            {item.value}
          </dd>
          <dd className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
            {item.detail}
          </dd>
        </div>
      ))}
    </dl>
  );
}

interface ArchitectureLane {
  stage: string;
  title: string;
  detail: string;
}

export function ArchitectureDiagram({
  title,
  lanes,
}: {
  title: string;
  lanes: ArchitectureLane[];
}) {
  return (
    <figure className="my-8 rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-4 sm:p-6">
      <figcaption className="font-display text-sm font-semibold text-[var(--color-text-primary)]">
        {title}
      </figcaption>
      <ol className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {lanes.map((lane, index) => (
          <li
            key={lane.title}
            className="relative flex flex-col justify-between rounded-[12px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-canvas)] p-3.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-data text-[11px] font-medium text-[var(--color-accent-text)]">
                  {lane.stage}
                </span>
                {index < lanes.length - 1 && (
                  <ArrowRight
                    className="hidden h-3.5 w-3.5 text-[var(--color-text-muted)] lg:block"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
              </div>
              <h4 className="font-display mt-1.5 text-sm font-semibold text-[var(--color-text-primary)]">
                {lane.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {lane.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export const caseStudyMdxComponents = {
  HeroFrame,
  MetricStrip,
  ArchitectureDiagram,
};
