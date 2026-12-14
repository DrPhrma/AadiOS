import { ArrowRight } from "lucide-react";
import { TypeLine } from "@/components/hero/type-line";
import { Button } from "@/components/ui/button";
import { CyberGlobeCanvas } from "@/components/visuals/cyber-globe-canvas";
import { site } from "@/data/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-dvh flex-col overflow-hidden px-4 pb-8 pt-24 sm:px-6 sm:pb-10 sm:pt-28 lg:px-8">
      {/* Interactive High-Detail 3D Earth & Telemetry Globe (Drag to rotate) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[5%]">
        <CyberGlobeCanvas className="pointer-events-auto h-[460px] w-[460px] cursor-grab opacity-65 active:cursor-grabbing sm:h-[580px] sm:w-[580px] lg:h-[680px] lg:w-[680px] lg:opacity-95" />
      </div>

      {/* Subtle vignette so foreground copy always stays crisp */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent lg:via-bg/40" />

      <div className="pointer-events-none relative mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-center py-6">
          <p className="boot-1 kicker flex items-center gap-2.5 text-muted">
            <span className="status-dot size-1.5 rounded-full bg-signal" />
            sys / home / aadi
          </p>

          <h1 className="boot-2 mt-4 max-w-full font-display text-display text-fg drop-shadow-[0_0_24px_rgba(255,255,255,0.22)]">
            {site.name.toUpperCase()}
          </h1>

          <div className="boot-3 mt-4 max-w-xl">
            {reduced ? (
              <p className="text-lg text-fg sm:text-xl">{site.tagline}</p>
            ) : (
              <TypeLine className="text-lg text-fg sm:text-xl" />
            )}
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {site.support}
            </p>
          </div>

          <div className="boot-4 pointer-events-auto mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#work">
                Explore Work
                <ArrowRight className="size-4" />
              </a>
            </Button>
            {site.githubUrl ? (
              <Button asChild variant="ghost">
                <a href={site.githubUrl} target="_blank" rel="noreferrer noopener">
                  GitHub
                </a>
              </Button>
            ) : (
              <Button asChild variant="ghost">
                <a href="/#contact">GitHub</a>
              </Button>
            )}
          </div>
        </div>

        {/* Clean Bottom Telemetry Strip */}
        <div className="boot-5 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 font-mono text-micro text-muted">
          <div className="flex items-center gap-2">
            <span className="text-fg">{site.status.system}</span>
            <span className="text-subtle">//</span>
            <span>{site.status.focus}</span>
          </div>
          <span className="hidden text-subtle sm:inline">
            DRAG GLOBE TO INTERACT
          </span>
        </div>
      </div>
    </section>
  );
}
