import { type PointerEvent, useRef, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { NetworkTopologyVisual } from "@/components/visuals/cyber-telemetry-visuals";
import { type SkillGroup, skillGroups, type SkillGroupId } from "@/data/skills";
import { cn } from "@/lib/cn";

export function SkillConstellation() {
  const [active, setActive] = useState<SkillGroupId | "all">("all");
  const current = skillGroups.find((g) => g.id === active);

  return (
    <Section
      id="skills"
      kicker="04 / Skills"
      title="Skills I've actually used."
    >
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              label="All"
              on={active === "all"}
              onClick={() => setActive("all")}
            />
            {skillGroups.map((group) => (
              <FilterChip
                key={group.id}
                label={group.label}
                on={active === group.id}
                onClick={() => setActive(group.id)}
              />
            ))}
          </div>

          {current ? (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              {current.blurb}
            </p>
          ) : (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              Select a group to focus on it. These are tools and languages I've used
              in real projects.
            </p>
          )}
        </div>

        <Reveal>
          <NetworkTopologyVisual active={active} />
        </Reveal>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const isSelected = active === group.id;
          const dim = active !== "all" && !isSelected;
          return (
            <Reveal key={group.id} delay={i * 55}>
              <SkillGroupCard
                group={group}
                index={i}
                isSelected={isSelected}
                dim={dim}
                onClick={() =>
                  setActive((v) => (v === group.id ? "all" : group.id))
                }
              />
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function SkillGroupCard({
  group,
  index,
  isSelected,
  dim,
  onClick,
}: {
  group: SkillGroup;
  index: number;
  isSelected: boolean;
  dim: boolean;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onClick}
      onPointerMove={handlePointerMove}
      className={cn(
        "liquid-glass group relative h-full w-full overflow-hidden rounded-xl p-4 text-left transition-[transform,box-shadow,opacity] duration-[480ms] ease-[var(--ease-spring)] hover:-translate-y-1.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_rgba(255,255,255,0.22),0_22px_46px_-16px_rgba(0,0,0,0.9)] active:scale-[0.985]",
        isSelected && "ring-1 ring-white/40",
        dim && "opacity-40",
      )}
    >
      {/* Cursor-tracking liquid-glass radial spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.085), transparent 65%)",
        }}
      />

      <div className="relative">
        <div className="flex items-center justify-between">
          <p className="font-mono text-micro tracking-wide text-muted transition-colors duration-300 group-hover:text-fg/85">
            {String(index + 1).padStart(2, "0")}
          </p>
          <span className="font-mono text-micro text-subtle">
            {group.skills.length} nodes
          </span>
        </div>
        <h3 className="mt-1.5 font-display text-xl text-fg transition-transform duration-[420ms] ease-[var(--ease-spring)] group-hover:translate-x-0.5">
          {group.label}
        </h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {group.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-xs text-muted transition-colors duration-300 group-hover:border-white/22 group-hover:text-fg/90"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </button>
  );
}

function FilterChip({
  label,
  on,
  onClick,
}: {
  label: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "liquid-sheen min-h-9 rounded-full px-4 font-mono text-xs tracking-wide transition-all duration-[var(--motion-fast)] ease-[var(--ease-spring)] hover:-translate-y-0.5 active:scale-95",
        on
          ? "bg-white/15 text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_rgba(255,255,255,0.22)]"
          : "liquid-glass text-muted hover:text-fg",
      )}
    >
      {label}
    </button>
  );
}
