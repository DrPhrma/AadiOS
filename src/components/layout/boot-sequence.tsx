import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const SESSION_KEY = "aadi-os-booted";

export function BootSequence() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    setVisible(true);
    const start = performance.now();
    const duration = 850;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setFading(true);
        window.setTimeout(() => setVisible(false), 320);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  if (!visible) return null;

  return (
    <div
      onClick={() => setVisible(false)}
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-bg px-6 py-6 transition-opacity duration-300 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between font-mono text-micro tracking-[0.16em] text-muted">
        <span className="text-fg">{site.os}</span>
        <span>{site.status.status}</span>
      </div>

      <div className="mx-auto flex flex-col items-center text-center">
        <div className="relative mb-6 flex size-24 items-center justify-center">
          <svg viewBox="0 0 100 100" className="size-full" fill="none">
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="rgba(255, 255, 255, 0.16)"
              strokeDasharray="3 4"
            />
            <circle
              cx="50"
              cy="50"
              r="28"
              stroke="rgba(255, 255, 255, 0.14)"
            />
            <polygon
              points="50,18 78,34 78,66 50,82 22,66 22,34"
              stroke="rgba(215, 221, 230, 0.55)"
              strokeWidth="1"
            />
            <circle cx="50" cy="50" r="3.5" fill="#e8eaef" />
          </svg>
        </div>
        <p className="kicker">SYS / INITIALIZING</p>
        <p className="mt-2 font-display text-3xl text-fg sm:text-4xl">
          Establishing link.
        </p>
        <div className="mt-5 flex w-56 items-center gap-3">
          <div className="h-px flex-1 overflow-hidden bg-white/10">
            <div
              className="h-full bg-fg transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-micro tabular-nums text-muted">
            {String(progress).padStart(3, "0")} / 100
          </span>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between font-mono text-micro text-subtle">
        <span>{site.tagline}</span>
        <span>CLICK TO SKIP</span>
      </div>
    </div>
  );
}
