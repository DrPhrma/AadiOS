import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function About() {
  return (
    <Section
      id="about"
      kicker="02 / About"
      title="I started building before I really knew what I was doing."
    >
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-10">
        <Reveal>
          <div className="space-y-4 text-base leading-relaxed text-muted">
            <p className="text-fg/95">
              Near the end of Class 8 a first personal portfolio went live. It was
              imperfect. That was the point — a page existed because it was made,
              not because it was ready.
            </p>
            <p>
              The path after that did not follow a syllabus. Cybersecurity labs.
              Linux guests that would not talk to the host. Local models that
              failed in useful ways. A desktop assistant assembled in pieces. A
              coastal town that only existed inside a game prototype.
            </p>
            <p>
              The through-line is a habit: build, test, break, debug, fix, iterate.
              Titles come later. The work comes first.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid gap-4 sm:grid-cols-2">
            <article>
              <p className="kicker mb-2.5">Version 01</p>
              <MediaFrame
                src="/AadiOS/images/version-01.png"
                alt="First portfolio"
                caption="Class 8"
              />
              <p className="mt-2.5 font-mono text-xs text-subtle">
                First portfolio — end of Class 8.
              </p>
            </article>
            <article>
              <p className="kicker mb-2.5">Version 02</p>
              <MediaFrame
                src="/AadiOS/images/version-02.png"
                alt="Current portfolio"
                caption="2026"
              />
              <p className="mt-2.5 font-mono text-xs text-subtle">
                Current portfolio.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
