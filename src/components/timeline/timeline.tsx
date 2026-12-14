import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { timeline } from "@/data/timeline";

export function Timeline() {
  return (
    <Section
      id="timeline"
      kicker="07 / Timeline"
      title="Curiosity, then ambition."
    >
      <ol className="relative mx-auto max-w-3xl border-l border-line pl-8 sm:pl-12">
        <span
          className="timeline-spine pointer-events-none absolute top-0 left-0 h-full w-px"
          aria-hidden="true"
        />
        {timeline.map((event, i) => (
          <li key={event.id} className="relative pb-6 last:pb-0">
            <span className="absolute -left-[37px] top-5 size-2.5 rounded-full bg-bg shadow-[0_0_0_1.5px_var(--color-accent),0_0_12px_rgba(215,221,230,0.45)] sm:-left-[53px]" />
            <Reveal delay={i * 40}>
              <article className="liquid-glass liquid-glass-hover rounded-xl p-4 sm:p-5">
                <p className="kicker">{event.kicker}</p>
                <h3 className="mt-1.5 font-display text-xl text-fg">
                  {event.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                  {event.text}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
