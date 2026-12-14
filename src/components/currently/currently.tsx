import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { site } from "@/data/site";

const panels = [
  { kicker: "Building", items: site.currently.building },
  { kicker: "Learning", items: site.currently.learning },
  { kicker: "Experimenting with", items: site.currently.experimenting },
] as const;

export function Currently() {
  return (
    <Section
      id="now"
      kicker="08 / Currently"
      title="What I'm focused on."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {panels.map((panel, i) => (
          <Reveal key={panel.kicker} delay={i * 70}>
            <article className="liquid-glass liquid-glass-hover h-full rounded-xl p-5">
              <div className="flex items-center justify-between border-b border-line pb-2.5">
                <p className="kicker text-fg/90">{panel.kicker}</p>
                <span className="font-mono text-micro text-subtle">0{i + 1}</span>
              </div>
              <ul className="mt-3 space-y-0.5">
                {panel.items.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center justify-between border-b border-line py-2 font-mono text-sm text-fg last:border-b-0"
                  >
                    <span>{item}</span>
                    <span className="text-micro text-subtle">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
