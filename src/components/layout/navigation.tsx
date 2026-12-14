import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { cn } from "@/lib/cn";

const spyIds = nav.map((item) => item.id);

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const spyActive = useScrollSpy(spyIds);
  const [clickedId, setClickedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const active = clickedId ?? spyActive;
  const pillTarget = hoveredId ?? active;
  const panelId = useId();

  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  // Clear optimistic click lock once scroll-spy catches up or after smooth scroll settles
  useEffect(() => {
    if (!clickedId) return;
    if (spyActive === clickedId) {
      setClickedId(null);
      return;
    }
    const timer = window.setTimeout(() => setClickedId(null), 900);
    return () => window.clearTimeout(timer);
  }, [clickedId, spyActive]);

  const updatePill = () => {
    const el = itemRefs.current[pillTarget];
    if (!el) return;
    setPill({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updatePill();
  }, [pillTarget]);

  useEffect(() => {
    const onResize = () => updatePill();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pillTarget]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--ease-spring)]",
        scrolled || open
          ? "bg-bg/75 shadow-[var(--shadow-border)] backdrop-blur-2xl"
          : "bg-gradient-to-b from-bg/80 to-transparent",
      )}
    >
      {/* Fluid scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-gradient-to-r from-white/25 via-white/75 to-white/40 transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-mono text-xs tracking-wider text-fg"
          onClick={() => setOpen(false)}
        >
          <span className="liquid-glass inline-flex size-7 items-center justify-center rounded-full text-micro font-semibold text-fg transition-transform duration-[var(--motion-fast)] ease-[var(--ease-spring)] group-hover:scale-105">
            A
          </span>
          <span className="tracking-[0.16em]">{site.os}</span>
        </Link>

        <nav
          ref={navRef}
          onPointerLeave={() => setHoveredId(null)}
          className="liquid-glass relative hidden items-center gap-1 rounded-full p-1 lg:flex"
          aria-label="Primary"
        >
          {/* Fluid sliding liquid-glass active/hover indicator */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute top-1 bottom-1 rounded-full bg-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_rgba(255,255,255,0.18),0_4px_16px_-4px_rgba(0,0,0,0.45)] transition-[transform,width,opacity] duration-[320ms] ease-[var(--ease-smooth-out)] will-change-[transform,width]",
              pill.ready ? "opacity-100" : "opacity-0",
            )}
            style={{
              width: `${pill.width}px`,
              transform: `translate3d(${pill.left}px, 0, 0)`,
              left: 0,
            }}
          />

          {nav.map((item) => {
            const isHighlighted = pillTarget === item.id;
            return (
              <a
                key={item.id}
                ref={(node) => {
                  itemRefs.current[item.id] = node;
                }}
                href={item.href}
                onPointerEnter={() => setHoveredId(item.id)}
                onClick={() => setClickedId(item.id)}
                className={cn(
                  "relative z-10 rounded-full px-3.5 py-1.5 font-mono text-micro uppercase tracking-[0.14em] transition-colors duration-[260ms] ease-[var(--ease-spring)] active:scale-95",
                  isHighlighted ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="liquid-glass inline-flex size-10 items-center justify-center rounded-full text-fg transition-transform active:scale-95 lg:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id={panelId}
          className="border-t border-line bg-bg/95 backdrop-blur-2xl lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-4">
            {nav.map((item, i) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-between border-b border-line font-mono text-sm text-fg last:border-b-0"
              >
                <span>{item.label}</span>
                <span className="text-muted">0{i + 1}</span>
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
