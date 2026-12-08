"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Move, RotateCcw } from "lucide-react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type AnimationPlaybackControls,
  type PanInfo,
} from "motion/react";
import { ProjectVisual } from "@/components/project-visual";
import { stageArtifacts } from "@/data/projects";
import type { StageArtifact } from "@/types/portfolio";

interface DragBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface DesktopArtifactCardProps {
  artifact: StageArtifact;
  stageRef: React.RefObject<HTMLDivElement | null>;
  zIndex: number;
  resetSignal: number;
  canHoverTilt: boolean;
  isDesktop: boolean;
  onFocusCard: (id: string) => void;
  onCardMoved: () => void;
}

function DesktopArtifactCard({
  artifact,
  stageRef,
  zIndex,
  resetSignal,
  canHoverTilt,
  isDesktop,
  onFocusCard,
  onCardMoved,
}: DesktopArtifactCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const slotRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [bounds, setBounds] = useState<DragBounds>({ left: 0, right: 0, top: 0, bottom: 0 });
  const dragDistanceRef = useRef(0);
  const activeAnimXRef = useRef<AnimationPlaybackControls | null>(null);
  const activeAnimYRef = useRef<AnimationPlaybackControls | null>(null);

  // Track-phase 1:1 motion values relative to this card's stationary grid slot
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring-smoothed decorative hover tilt (fine pointer only)
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(rawTiltY, { stiffness: 180, damping: 20 });

  const stopActiveAnimations = useCallback(() => {
    activeAnimXRef.current?.stop();
    activeAnimYRef.current?.stop();
    activeAnimXRef.current = null;
    activeAnimYRef.current = null;
  }, []);

  // Compute numeric drag bounds from the stationary grid slot inside the stage.
  // Using numeric bounds (not a RefObject) keeps Motion in pure x/y MotionValue mode
  // so Reset Layout always animates cleanly back to (0, 0).
  useEffect(() => {
    if (!isDesktop) return;
    const stageEl = stageRef.current;
    const slotEl = slotRef.current;
    if (!stageEl || !slotEl) return;

    const measure = () => {
      const stageRect = stageEl.getBoundingClientRect();
      const slotRect = slotEl.getBoundingClientRect();
      if (stageRect.width === 0 || slotRect.width === 0) return;

      const pad = 16;
      const footerReserve = 48;
      setBounds({
        left: Math.min(0, stageRect.left + pad - slotRect.left),
        right: Math.max(0, stageRect.right - pad - slotRect.right),
        top: Math.min(0, stageRect.top + pad - slotRect.top),
        bottom: Math.max(0, stageRect.bottom - footerReserve - slotRect.bottom),
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stageEl);
    observer.observe(slotEl);
    return () => observer.disconnect();
  }, [isDesktop, stageRef]);

  // Reset coordinates cleanly when crossing back into desktop view
  useEffect(() => {
    if (!isDesktop) return;
    stopActiveAnimations();
    x.set(0);
    y.set(0);
  }, [isDesktop, stopActiveAnimations, x, y]);

  // Reset Layout button: stop any in-flight drag spring and glide back to (0, 0) with zero bounce
  useEffect(() => {
    if (resetSignal === 0) return;
    stopActiveAnimations();
    if (prefersReducedMotion) {
      x.set(0);
      y.set(0);
      return;
    }
    activeAnimXRef.current = animate(x, 0, { type: "spring", duration: 0.36, bounce: 0 });
    activeAnimYRef.current = animate(y, 0, { type: "spring", duration: 0.36, bounce: 0 });
  }, [resetSignal, prefersReducedMotion, stopActiveAnimations, x, y]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canHoverTilt || prefersReducedMotion || isDragging) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawTiltX.set(-py * 7);
    rawTiltY.set(px * 7);
  };

  const handlePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const handleDragStart = () => {
    stopActiveAnimations();
    setIsDragging(true);
    dragDistanceRef.current = 0;
    rawTiltX.set(0);
    rawTiltY.set(0);
    onFocusCard(artifact.id);
  };

  const handleDrag = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    dragDistanceRef.current = Math.hypot(info.offset.x, info.offset.y);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    if (dragDistanceRef.current > 6) {
      onCardMoved();
      if (!prefersReducedMotion) {
        const targetX = Math.max(
          bounds.left,
          Math.min(bounds.right, x.get() + Math.max(-24, Math.min(24, info.velocity.x * 0.03)))
        );
        const targetY = Math.max(
          bounds.top,
          Math.min(bounds.bottom, y.get() + Math.max(-24, Math.min(24, info.velocity.y * 0.03)))
        );
        activeAnimXRef.current = animate(x, targetX, {
          type: "spring",
          duration: 0.42,
          bounce: 0.15,
          velocity: info.velocity.x,
        });
        activeAnimYRef.current = animate(y, targetY, {
          type: "spring",
          duration: 0.42,
          bounce: 0.15,
          velocity: info.velocity.y,
        });
      }
    }
  };

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragDistanceRef.current > 6) {
      event.preventDefault();
      dragDistanceRef.current = 0;
    }
  };

  return (
    <div ref={slotRef} className="relative" style={{ zIndex }}>
      <motion.div
        drag={isDesktop}
        dragConstraints={bounds}
        dragElastic={0.18}
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onPointerDown={() => onFocusCard(artifact.id)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          x,
          y,
          rotate: prefersReducedMotion ? 0 : artifact.layout.rotate * 0.55,
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          boxShadow: "var(--shadow-stage-card)",
          transformPerspective: 900,
        }}
        whileDrag={{ scale: 1.02 }}
        className={`relative select-none rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-elevated)] p-2.5 transition-colors duration-150 hover-accent-border ${
          isDragging ? "cursor-grabbing border-[var(--color-accent-border)]" : "cursor-grab"
        }`}
      >
        <ProjectVisual kind={artifact.visual} variant="compact" />

        <div className="mt-2.5 flex items-start justify-between gap-2 px-1">
          <div className="min-w-0">
            <h3 className="font-display truncate text-sm font-semibold text-[var(--color-text-primary)]">
              {artifact.title}
            </h3>
            <p className="truncate text-xs text-[var(--color-text-secondary)]">
              {artifact.caption}
            </p>
          </div>

          <Link
            href={artifact.href}
            onClick={handleLinkClick}
            aria-label={artifact.linkLabel}
            className="pressable inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)] hover-accent-border"
          >
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-[var(--color-border-subtle)] px-1 pt-2">
          <span className="font-mono-data text-[11px] text-[var(--color-accent-text)]">
            {artifact.metric}
          </span>
          <span
            className="inline-flex items-center gap-1 text-[11px] text-[var(--color-text-muted)]"
            aria-hidden="true"
          >
            <Move className="h-3 w-3" strokeWidth={1.5} />
          </span>
        </div>
      </motion.div>
    </div>
  );
}

const initialZOrder: Record<string, number> = Object.fromEntries(
  stageArtifacts.map((item) => [item.id, item.layout.zIndex])
);

export function HeroStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [hasMoved, setHasMoved] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [canHoverTilt, setCanHoverTilt] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [zOrder, setZOrder] = useState<Record<string, number>>(initialZOrder);
  const topZRef = useRef(stageArtifacts.length + 1);

  useEffect(() => {
    const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHoverTilt(hoverMq.matches);
    const hoverHandler = (event: MediaQueryListEvent) => setCanHoverTilt(event.matches);
    hoverMq.addEventListener("change", hoverHandler);

    const desktopMq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(desktopMq.matches);
    const desktopHandler = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
      if (!event.matches) {
        setHasMoved(false);
        setZOrder(initialZOrder);
      }
    };
    desktopMq.addEventListener("change", desktopHandler);

    return () => {
      hoverMq.removeEventListener("change", hoverHandler);
      desktopMq.removeEventListener("change", desktopHandler);
    };
  }, []);

  const handleFocusCard = useCallback((id: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZOrder((prev) => ({ ...prev, [id]: nextZ }));
  }, []);

  const handleReset = () => {
    setResetSignal((count) => count + 1);
    setZOrder(initialZOrder);
    topZRef.current = stageArtifacts.length + 1;
    setHasMoved(false);
  };

  return (
    <div className="w-full">
      {/* Desktop interactive tactile stage */}
      <div className="hidden lg:block">
        <div
          ref={stageRef}
          className="relative w-full overflow-hidden rounded-[20px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-5"
        >
          {/* Subtle calibration drafting frame */}
          <div
            className="pointer-events-none absolute inset-3.5 rounded-[12px] border border-dashed border-[var(--color-border-subtle)] opacity-55"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-2 gap-4">
            {stageArtifacts.map((artifact) => (
              <DesktopArtifactCard
                key={artifact.id}
                artifact={artifact}
                stageRef={stageRef}
                zIndex={zOrder[artifact.id] ?? artifact.layout.zIndex}
                resetSignal={resetSignal}
                canHoverTilt={canHoverTilt}
                isDesktop={isDesktop}
                onFocusCard={handleFocusCard}
                onCardMoved={() => setHasMoved(true)}
              />
            ))}
          </div>

          <div className="relative z-30 mt-4 flex min-h-7 items-center justify-between gap-3 pt-1">
            <span className="font-mono-data text-[11px] text-[var(--color-text-muted)]">
              Drag cards to rearrange · select arrow to open
            </span>
            {hasMoved && (
              <button
                type="button"
                onClick={handleReset}
                className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-primary)] hover-accent-border"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Reset layout</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile & tablet native CSS horizontal scroll-snap deck (next card peeks cleanly) */}
      <div className="-mx-5 sm:-mx-8 lg:hidden">
        <div className="snap-deck" aria-label="Featured work showcase">
          {stageArtifacts.map((artifact) => (
            <article
              key={artifact.id}
              className="snap-deck-item rounded-[16px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-elevated)] p-3"
              style={{ boxShadow: "var(--shadow-elevated)" }}
            >
              <ProjectVisual kind={artifact.visual} variant="compact" />
              <div className="mt-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-[var(--color-text-primary)]">
                    {artifact.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--color-text-secondary)]">
                    {artifact.caption}
                  </p>
                </div>
                <Link
                  href={artifact.href}
                  aria-label={artifact.linkLabel}
                  className="pressable inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]"
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
              <p className="font-mono-data mt-2.5 border-t border-[var(--color-border-subtle)] pt-2 text-xs text-[var(--color-accent-text)]">
                {artifact.metric}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
