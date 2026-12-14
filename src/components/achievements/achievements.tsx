import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { achievements } from "@/data/achievements";

const groups = ["Cybersecurity", "Development", "Academic"] as const;

export function Achievements() {
  return (
    <Section
      id="achievements"
      kicker="06 / Record"
      title="What's on the record."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        {groups.map((group, i) => (
          <Reveal key={group} delay={i * 80}>
            <div className={group === "Academic" ? "opacity-85" : undefined}>
              <div className="mb-3 flex items-center justify-between border-b border-line pb-2">
                <p className="kicker text-fg/90">{group}</p>
                <span className="font-mono text-micro text-subtle">
                  0{i + 1}
                </span>
              </div>
              <ul className="space-y-2.5">
                {achievements
                  .filter((a) => a.group === group)
                  .map((item) => (
                    <li
                      key={item.id}
                      className="liquid-glass liquid-glass-hover rounded-xl p-3.5"
                    >
                      <p className="text-sm font-medium text-fg">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
