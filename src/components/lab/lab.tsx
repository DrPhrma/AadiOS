import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import {
  experimentCategories,
  experiments,
  statusCopy,
  type ExperimentCategory,
  type ExperimentStatus,
} from "@/data/experiments";
import { cn } from "@/lib/cn";

const tone: Record<ExperimentStatus, string> = {
  completed: "text-signal",
  "in-progress": "text-fg",
  experiment: "text-muted",
  archived: "text-subtle",
};

const dotTone: Record<ExperimentStatus, string> = {
  completed: "bg-signal",
  "in-progress": "bg-fg",
  experiment: "bg-muted",
  archived: "bg-subtle",
};

export function Lab() {
  const [cat, setCat] = useState<ExperimentCategory | "all">("all");
  const list = useMemo(
    () => (cat === "all" ? experiments : experiments.filter((e) => e.category === cat)),
    [cat],
  );

  return (
    <Section
      id="lab"
      kicker="05 / Lab"
      title="Experiments."
    >
      <div className="flex flex-wrap gap-2">
        {experimentCategories.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={cat === item.id}
            onClick={() => setCat(item.id)}
            className={cn(
              "liquid-sheen min-h-9 rounded-full px-4 font-mono text-xs tracking-wide transition-all duration-[var(--motion-fast)] ease-[var(--ease-spring)] hover:-translate-y-0.5 active:scale-95",
              cat === item.id
                ? "bg-white/15 text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_rgba(255,255,255,0.22)]"
                : "liquid-glass text-muted hover:text-fg",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item, i) => (
          <Reveal key={item.id} delay={(i % 6) * 40}>
            <article className="liquid-glass liquid-glass-hover flex h-full flex-col rounded-xl p-4">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
                <p className="font-mono text-micro uppercase tracking-wider text-subtle">
                  {item.category}
                </p>
                <p
                  className={cn(
                    "inline-flex items-center gap-1.5 font-mono text-micro tracking-wide",
                    tone[item.status],
                  )}
                >
                  <span className={cn("size-1.5 rounded-full", dotTone[item.status])} />
                  {statusCopy[item.status]}
                </p>
              </div>
              <h3 className="mt-3 text-base font-medium text-fg">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.blurb}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
