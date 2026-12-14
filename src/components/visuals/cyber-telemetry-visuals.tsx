import type { SkillGroupId } from "@/data/skills";
import { cn } from "@/lib/cn";

/**
 * Interactive cybersecurity & systems topology SVG in neutral obsidian/silver.
 */
export function NetworkTopologyVisual({
  active,
  className,
}: {
  active: SkillGroupId | "all";
  className?: string;
}) {
  const nodes: {
    id: SkillGroupId;
    label: string;
    code: string;
    cx: number;
    cy: number;
  }[] = [
    { id: "programming", label: "CODE", code: "01", cx: 90, cy: 58 },
    { id: "ai", label: "LOCAL AI", code: "02", cx: 210, cy: 44 },
    { id: "systems", label: "LINUX / VM", code: "03", cx: 325, cy: 70 },
    { id: "security", label: "CYBERSEC", code: "04", cx: 285, cy: 162 },
    { id: "development", label: "DEV / OPS", code: "05", cx: 165, cy: 172 },
    { id: "game", label: "2D ENGINE", code: "06", cx: 64, cy: 142 },
  ];

  const isHighlighted = (id: SkillGroupId) => active === "all" || active === id;

  return (
    <div
      className={cn(
        "liquid-glass relative overflow-hidden rounded-xl p-4",
        className,
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 390 212"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="195"
          cy="108"
          r="88"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeDasharray="3 5"
        />
        <circle
          cx="195"
          cy="108"
          r="50"
          stroke="rgba(255, 255, 255, 0.12)"
        />

        <circle
          cx="195"
          cy="108"
          r="15"
          fill="rgba(255, 255, 255, 0.06)"
          stroke="rgba(215, 221, 230, 0.45)"
        />
        <text
          x="195"
          y="111"
          textAnchor="middle"
          fill="#e8eaef"
          fontSize="7"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="0.12em"
        >
          CORE
        </text>

        {nodes.map((node) => {
          const on = isHighlighted(node.id);
          return (
            <line
              key={`edge-${node.id}`}
              x1="195"
              y1="108"
              x2={node.cx}
              y2={node.cy}
              stroke={on ? "rgba(215, 221, 230, 0.48)" : "rgba(255, 255, 255, 0.08)"}
              strokeWidth={on ? "1.3" : "0.8"}
              strokeDasharray={on ? undefined : "2 4"}
            />
          );
        })}

        {nodes.map((node, i) => {
          const next = nodes[(i + 1) % nodes.length];
          const on = isHighlighted(node.id) && isHighlighted(next.id);
          return (
            <line
              key={`ring-${node.id}`}
              x1={node.cx}
              y1={node.cy}
              x2={next.cx}
              y2={next.cy}
              stroke={on ? "rgba(255, 255, 255, 0.18)" : "rgba(255, 255, 255, 0.05)"}
              strokeWidth="0.8"
            />
          );
        })}

        {nodes.map((node) => {
          const on = isHighlighted(node.id);
          return (
            <g key={node.id} opacity={on ? 1 : 0.32}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r={on ? 13 : 10}
                fill={on ? "rgba(17, 19, 24, 0.95)" : "rgba(8, 9, 11, 0.85)"}
                stroke={on ? "#d7dde6" : "rgba(255, 255, 255, 0.22)"}
                strokeWidth={on ? "1.4" : "1"}
              />
              <text
                x={node.cx}
                y={node.cy + 2.5}
                textAnchor="middle"
                fill={on ? "#e8eaef" : "#8d939e"}
                fontSize="7"
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.code}
              </text>
              <text
                x={node.cx}
                y={node.cy + 23}
                textAnchor="middle"
                fill={on ? "#e8eaef" : "#5c6370"}
                fontSize="7.5"
                fontFamily="IBM Plex Mono, monospace"
                letterSpacing="0.08em"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Compact Packet Inspection Radar in neutral monochrome + sage signal.
 */
export function PacketRadarVisual({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="size-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="60" cy="60" r="54" stroke="rgba(255, 255, 255, 0.14)" />
        <circle cx="60" cy="60" r="36" stroke="rgba(255, 255, 255, 0.12)" strokeDasharray="2 3" />
        <circle cx="60" cy="60" r="18" stroke="rgba(255, 255, 255, 0.18)" />
        <line x1="60" y1="4" x2="60" y2="116" stroke="rgba(255, 255, 255, 0.1)" />
        <line x1="4" y1="60" x2="116" y2="60" stroke="rgba(255, 255, 255, 0.1)" />
        <g className="radar-sweep origin-center">
          <path
            d="M60 60 L60 6 A54 54 0 0 1 106 32 Z"
            fill="url(#radarGrad)"
          />
          <line x1="60" y1="60" x2="60" y2="6" stroke="rgba(215, 221, 230, 0.7)" strokeWidth="1.2" />
        </g>
        <circle cx="82" cy="36" r="2.2" fill="#e8eaef" />
        <circle cx="38" cy="76" r="1.8" fill="#8fad9c" />
        <defs>
          <linearGradient id="radarGrad" x1="60" y1="6" x2="106" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgba(215, 221, 230, 0.24)" />
            <stop offset="1" stopColor="rgba(215, 221, 230, 0)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
