import type { ReactNode } from "react";
import { BootSequence } from "@/components/layout/boot-sequence";
import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { CursorTrail } from "@/components/visuals/cursor-trail";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh bg-bg text-fg">
      <BootSequence />
      <CursorTrail />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <div className="aurora-horizon pointer-events-none fixed inset-x-0 top-0 h-[540px]" />
      <div className="site-grid grid-drift pointer-events-none fixed inset-0" />
      <div className="noise pointer-events-none fixed inset-0" />
      <Navigation />
      <main id="main" className="relative">
        {children}
      </main>
      <Footer />
    </div>
  );
}
