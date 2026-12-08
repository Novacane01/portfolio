import type { ProjectVisualKind } from "@/types/portfolio";

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  variant?: "compact" | "featured";
}

export function ProjectVisual({ kind, variant = "compact" }: ProjectVisualProps) {
  const heightClass = variant === "featured" ? "h-56 sm:h-72" : "h-28";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[10px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-muted)] ${heightClass}`}
      aria-hidden="true"
    >
      {kind === "soundweave" && <SoundWeaveDiagram featured={variant === "featured"} />}
      {kind === "neurocoda" && <NeurocodaDiagram featured={variant === "featured"} />}
      {kind === "aig" && <AigDiagram featured={variant === "featured"} />}
      {kind === "ubisoft-rl" && <UbisoftRlDiagram featured={variant === "featured"} />}
    </div>
  );
}

function SoundWeaveDiagram({ featured }: { featured: boolean }) {
  return (
    <svg
      viewBox="-8 -6 376 192"
      className="h-full w-full"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Concentric listening era rings */}
      <circle cx="180" cy="92" r="70" stroke="var(--color-border-subtle)" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="180" cy="92" r="42" stroke="var(--color-border-subtle)" strokeWidth="1" />

      {/* Directed transition edges */}
      <path d="M84 58 Q132 42 180 92" stroke="var(--color-accent-border)" strokeWidth="1.5" />
      <path d="M180 92 Q232 52 280 62" stroke="var(--color-accent-solid)" strokeWidth="1.75" />
      <path d="M180 92 Q226 124 268 134" stroke="var(--color-border-strong)" strokeWidth="1.25" />
      <path d="M180 92 Q132 132 94 132" stroke="var(--color-border-strong)" strokeWidth="1.25" />
      <path d="M94 132 Q180 156 268 134" stroke="var(--color-border-subtle)" strokeWidth="1" />
      <path d="M84 58 Q74 96 94 132" stroke="var(--color-border-subtle)" strokeWidth="1" />
      <path d="M280 62 Q292 98 268 134" stroke="var(--color-accent-border)" strokeWidth="1.25" />

      {/* Satellite artist/track nodes */}
      <circle cx="84" cy="58" r="11" fill="var(--color-bg-elevated)" stroke="var(--color-border-strong)" strokeWidth="1.5" />
      <circle cx="84" cy="58" r="3.5" fill="var(--color-text-secondary)" />

      <circle cx="280" cy="62" r="13" fill="var(--color-bg-elevated)" stroke="var(--color-accent-border)" strokeWidth="1.5" />
      <circle cx="280" cy="62" r="4.5" fill="var(--color-accent-solid)" />

      <circle cx="94" cy="132" r="9.5" fill="var(--color-bg-elevated)" stroke="var(--color-border-strong)" strokeWidth="1.25" />
      <circle cx="268" cy="134" r="10.5" fill="var(--color-bg-elevated)" stroke="var(--color-border-strong)" strokeWidth="1.25" />
      <circle cx="152" cy="36" r="5.5" fill="var(--color-bg-elevated)" stroke="var(--color-border-strong)" strokeWidth="1.25" />
      <circle cx="230" cy="146" r="5" fill="var(--color-bg-elevated)" stroke="var(--color-border-strong)" strokeWidth="1.25" />

      {/* Focal node */}
      <circle cx="180" cy="92" r="19" fill="var(--color-accent-tint)" stroke="var(--color-accent-solid)" strokeWidth="2" />
      <circle cx="180" cy="92" r="6.5" fill="var(--color-accent-solid)" />

      {featured && (
        <g fontFamily="var(--font-mono-stack)" fontSize="9" fill="var(--color-text-muted)">
          <text x="16" y="22">d3-force · Directed Transitions</text>
          <text x="252" y="168">SQLite Local Store</text>
        </g>
      )}
    </svg>
  );
}

function NeurocodaDiagram({ featured }: { featured: boolean }) {
  const waveBarsLeft = [18, 36, 52, 28, 60, 44, 24, 48, 32];
  const latentBlocks = [16, 28, 22, 30, 18];
  const waveBarsRight = [20, 34, 50, 26, 58, 42, 26, 46, 30];

  return (
    <svg
      viewBox="-8 -6 376 192"
      className="h-full w-full"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Center axis */}
      <line x1="20" y1="90" x2="340" y2="90" stroke="var(--color-border-subtle)" strokeWidth="1" />

      {/* Input 16kHz PCM bars */}
      {waveBarsLeft.map((h, i) => (
        <rect
          key={`in-${i}`}
          x={26 + i * 10}
          y={90 - h / 2}
          width="5"
          height={h}
          rx="2.5"
          fill="var(--color-text-muted)"
          opacity={0.72}
        />
      ))}

      {/* Encoder funnel */}
      <polygon
        points="122,48 156,70 156,110 122,132"
        fill="var(--color-bg-elevated)"
        stroke="var(--color-border-strong)"
        strokeWidth="1.25"
      />

      {/* Quantized latent bottleneck packets */}
      <rect
        x="162"
        y="62"
        width="36"
        height="56"
        rx="6"
        fill="var(--color-accent-tint)"
        stroke="var(--color-accent-solid)"
        strokeWidth="1.5"
      />
      {latentBlocks.map((w, i) => (
        <rect
          key={`q-${i}`}
          x={180 - w / 2}
          y={71 + i * 8}
          width={w}
          height="4"
          rx="2"
          fill="var(--color-accent-solid)"
        />
      ))}

      {/* Decoder expansion */}
      <polygon
        points="204,70 238,48 238,132 204,110"
        fill="var(--color-bg-elevated)"
        stroke="var(--color-border-strong)"
        strokeWidth="1.25"
      />

      {/* Reconstructed signal bars */}
      {waveBarsRight.map((h, i) => (
        <rect
          key={`out-${i}`}
          x={248 + i * 10}
          y={90 - h / 2}
          width="5"
          height={h}
          rx="2.5"
          fill="var(--color-accent-text)"
          opacity={0.86}
        />
      ))}

      {featured && (
        <g fontFamily="var(--font-mono-stack)" fontSize="9" fill="var(--color-text-muted)">
          <text x="26" y="22">16 kHz · 320-frame chunks</text>
          <text x="150" y="156">1→16→32→64</text>
          <text x="250" y="22">UDP Relay Out</text>
        </g>
      )}
    </svg>
  );
}

function AigDiagram({ featured }: { featured: boolean }) {
  const columns = [
    [0.2, 0.5, 0.3, 0.85, 0.4],
    [0.3, 0.4, 0.7, 0.6, 0.35],
    [0.15, 0.8, 0.9, 0.45, 0.25],
    [0.4, 0.65, 0.5, 0.3, 0.75],
    [0.25, 0.35, 0.6, 0.95, 0.5],
    [0.5, 0.7, 0.4, 0.55, 0.3],
  ];

  return (
    <svg
      viewBox="-8 -6 376 192"
      className="h-full w-full"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Left: Sliding-window spectrogram cells */}
      {columns.map((col, ci) =>
        col.map((intensity, ri) => (
          <rect
            key={`${ci}-${ri}`}
            x={28 + ci * 18}
            y={42 + ri * 18}
            width="13"
            height="13"
            rx="2.5"
            fill={intensity > 0.72 ? "var(--color-accent-solid)" : "var(--color-border-strong)"}
            opacity={0.28 + intensity * 0.72}
          />
        ))
      )}

      {/* 5s sliding window highlight */}
      <rect
        x="61"
        y="37"
        width="56"
        height="98"
        rx="6"
        stroke="var(--color-accent-solid)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />

      {/* Arrow */}
      <path d="M148 90 L186 90" stroke="var(--color-border-strong)" strokeWidth="1.5" />
      <path d="M180 84 L187 90 L180 96" stroke="var(--color-accent-solid)" strokeWidth="1.5" />

      {/* Right: Z-index layered acoustic scene plates */}
      <rect
        x="204"
        y="38"
        width="106"
        height="72"
        rx="8"
        fill="var(--color-bg-surface)"
        stroke="var(--color-border-subtle)"
        strokeWidth="1.25"
      />
      <rect
        x="218"
        y="54"
        width="106"
        height="72"
        rx="8"
        fill="var(--color-bg-elevated)"
        stroke="var(--color-border-strong)"
        strokeWidth="1.25"
      />
      <rect
        x="232"
        y="70"
        width="106"
        height="72"
        rx="8"
        fill="var(--color-accent-tint)"
        stroke="var(--color-accent-solid)"
        strokeWidth="1.5"
      />

      {/* Geometric acoustic confidence markers on top layer */}
      <circle cx="256" cy="96" r="8" fill="var(--color-accent-solid)" opacity="0.9" />
      <rect x="272" y="90" width="48" height="5" rx="2.5" fill="var(--color-text-primary)" opacity="0.75" />
      <rect x="272" y="100" width="34" height="4" rx="2" fill="var(--color-accent-text)" opacity="0.7" />
      <rect x="248" y="118" width="74" height="8" rx="4" fill="var(--color-bg-elevated)" opacity="0.85" />

      {featured && (
        <g fontFamily="var(--font-mono-stack)" fontSize="9" fill="var(--color-text-muted)">
          <text x="28" y="24">BEATs · 5s Window / 1s Stride</text>
          <text x="204" y="24">Z-Index Scene Layers</text>
        </g>
      )}
    </svg>
  );
}

function UbisoftRlDiagram({ featured }: { featured: boolean }) {
  return (
    <svg
      viewBox="-8 -6 376 192"
      className="h-full w-full"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Coordinate ground line */}
      <line x1="24" y1="142" x2="336" y2="142" stroke="var(--color-border-subtle)" strokeWidth="1" />

      {/* Baseline noisy sim-to-sim curve */}
      <path
        d="M32 54 C84 58, 118 118, 174 88 C222 62, 266 112, 326 92"
        stroke="var(--color-border-strong)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* KL-anchored + residual fine-tuned policy convergence curve */}
      <path
        d="M32 126 C92 118, 146 84, 206 64 C252 49, 290 46, 326 44"
        stroke="var(--color-accent-solid)"
        strokeWidth="2.25"
      />

      {/* Kinematic joint nodes along trajectory */}
      {[
        { cx: 88, cy: 112 },
        { cx: 158, cy: 82 },
        { cx: 234, cy: 56 },
        { cx: 312, cy: 45 },
      ].map((pt, i) => (
        <g key={i}>
          <line
            x1={pt.cx}
            y1={pt.cy}
            x2={pt.cx}
            y2="142"
            stroke="var(--color-border-subtle)"
            strokeWidth="1"
          />
          <circle
            cx={pt.cx}
            cy={pt.cy}
            r="5"
            fill="var(--color-bg-canvas)"
            stroke="var(--color-accent-solid)"
            strokeWidth="2"
          />
        </g>
      ))}

      {featured && (
        <g fontFamily="var(--font-mono-stack)" fontSize="9" fill="var(--color-text-muted)">
          <text x="28" y="24">KL Anchors + Residual Policy Transfer</text>
          <text x="218" y="164">MuJoCo · Newton · Godot</text>
        </g>
      )}
    </svg>
  );
}
