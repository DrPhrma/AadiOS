import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  accent: boolean;
}

/**
 * Subtle monochrome obsidian-silver & sage-signal particle trail following the cursor.
 * Automatically disabled on coarse/touch pointers and when reduced motion is preferred.
 */
export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: Particle[] = [];
    let rafId = 0;
    let lastX = -999;
    let lastY = -999;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const count = Math.min(3, Math.max(1, Math.floor(Math.hypot(dx, dy) / 14)));
      for (let i = 0; i < count; i++) {
        if (particles.length > 75) particles.shift();
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: dx * 0.04 + (Math.random() - 0.5) * 0.45,
          vy: dy * 0.04 + (Math.random() - 0.5) * 0.45 - 0.15,
          size: 1.1 + Math.random() * 1.6,
          alpha: 0.65 + Math.random() * 0.25,
          decay: 0.022 + Math.random() * 0.015,
          accent: Math.random() < 0.22,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (lastX < 0) {
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (Math.hypot(dx, dy) > 2) {
        spawn(e.clientX, e.clientY, dx, dy);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const burstCount = 10;
      for (let i = 0; i < burstCount; i++) {
        if (particles.length > 85) particles.shift();
        const angle = (i / burstCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const speed = 1.1 + Math.random() * 1.8;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.3 + Math.random() * 1.5,
          alpha: 0.85,
          decay: 0.025 + Math.random() * 0.012,
          accent: i % 3 === 0,
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        if (p.accent) {
          ctx.fillStyle = `rgba(143, 173, 156, ${p.alpha.toFixed(3)})`;
          ctx.shadowColor = "rgba(143, 173, 156, 0.5)";
        } else {
          ctx.fillStyle = `rgba(232, 234, 239, ${(p.alpha * 0.85).toFixed(3)})`;
          ctx.shadowColor = "rgba(215, 221, 230, 0.45)";
        }
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}
