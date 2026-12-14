import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { site } from "@/data/site";

export function Contact() {
  return (
    <Section
      id="contact"
      kicker="09 / Contact"
      title="Contact Me."
      aside="Dm opens"
    >
      <Reveal>
        <div className="liquid-glass liquid-glass-hover relative overflow-hidden rounded-2xl p-6 sm:p-8">
          <div className="aurora-horizon pointer-events-none absolute inset-x-0 top-0 h-28 opacity-80" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                If you are a student, a mentor, or someone building in the same
                neighbourhood of ideas — start a conversation.
              </p>
            </div>

            {site.githubUrl ? (
              <Button asChild className="shrink-0">
                <a href={site.githubUrl} target="_blank" rel="noreferrer noopener">
                  GitHub
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            ) : (
              <div className="liquid-glass rounded-xl p-5">
                <p className="font-mono text-xs tracking-wide text-subtle">GitHub</p>
                <p className="mt-2 text-sm text-muted">
                  A public profile is not listed yet. When it is, it will live here
                  — no placeholder account, no invented handle.
                </p>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
