import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { type PointerEvent, type ReactNode, useRef } from "react";
import { type Project, statusTone } from "@/data/projects";
import { cn } from "@/lib/cn";

export function ProjectCard({
  project,
  featured = false,
  wide = false,
}: {
  project: Project;
  featured?: boolean;
  wide?: boolean;
}) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const Wrapper = ({
    className,
    children,
  }: {
    className: string;
    children: ReactNode;
  }) => {
    if (project.externalUrl) {
      return (
        <a
          ref={cardRef}
          href={project.externalUrl}
          target="_blank"
          rel="noreferrer noopener"
          onPointerMove={handlePointerMove}
          className={className}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={cardRef}
        to="/projects/$slug"
        params={{ slug: project.slug }}
        onPointerMove={handlePointerMove}
        className={className}
      >
        {children}
      </Link>
    );
  };

  if (featured || wide) {
    return (
      <Wrapper className="liquid-glass group relative block overflow-hidden rounded-2xl p-3 transition-[transform,box-shadow] duration-[480ms] ease-[var(--ease-spring)] hover:-translate-y-1 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_rgba(255,255,255,0.22),0_24px_52px_-18px_rgba(0,0,0,0.9)] active:scale-[0.99] sm:p-4">
        {/* Cursor-tracking liquid-glass radial spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.075), transparent 65%)",
          }}
        />

        <article className="relative grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="relative aspect-video overflow-hidden rounded-xl bg-bg-raised">
            <img
              src={project.cover}
              alt={project.coverAlt}
              className="size-full object-cover transition-[transform,filter] duration-[680ms] ease-[var(--ease-spring)] group-hover:scale-[1.045] group-hover:brightness-105"
              loading="lazy"
            />
            <div className="media-scrim absolute inset-x-0 bottom-0 flex items-center justify-end px-4 py-3">
              <span className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/50 text-fg opacity-0 backdrop-blur-md transition-all duration-[360ms] ease-[var(--ease-spring)] translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 px-2 py-1 lg:px-4">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="kicker text-muted transition-colors duration-300 group-hover:text-fg/80">
                  {project.index} · {project.category}
                </span>
                <span
                  className={cn(
                    "rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-micro tracking-wide transition-colors duration-300 group-hover:border-white/25",
                    statusTone[project.status],
                  )}
                >
                  {project.statusLabel}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-2xl text-fg transition-transform duration-[420ms] ease-[var(--ease-spring)] group-hover:translate-x-0.5 sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {project.summary}
              </p>
              {featured ? (
                <p className="mt-2 text-xs leading-relaxed text-subtle">
                  {project.purpose}
                </p>
              ) : null}
            </div>

            <div className="space-y-3">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 5).map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-micro text-muted transition-colors duration-300 group-hover:border-white/20 group-hover:text-fg/85"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              {!project.hideCaseStudy ? (
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-fg">
                  <span className="link-underline">Open case study</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-[360ms] ease-[var(--ease-spring)] group-hover:translate-x-1 group-hover:-translate-y-1" />
                </p>
              ) : (
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-fg">
                  <span className="link-underline">Visit project</span>
                  <ArrowUpRight className="size-3.5 transition-transform duration-[360ms] ease-[var(--ease-spring)] group-hover:translate-x-1 group-hover:-translate-y-1" />
                </p>
              )}
            </div>
          </div>
        </article>
      </Wrapper>
    );
  }

  return (
    <Wrapper className="liquid-glass group relative block h-full overflow-hidden rounded-xl p-2.5 transition-[transform,box-shadow] duration-[480ms] ease-[var(--ease-spring)] hover:-translate-y-1.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_rgba(255,255,255,0.22),0_22px_46px_-16px_rgba(0,0,0,0.9)] active:scale-[0.985]">
      {/* Cursor-tracking liquid-glass radial spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.08), transparent 65%)",
        }}
      />

      <article className="relative flex h-full min-w-0 flex-col">
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-bg-raised">
          <img
            src={project.cover}
            alt={project.coverAlt}
            className="size-full object-cover transition-[transform,filter] duration-[680ms] ease-[var(--ease-spring)] group-hover:scale-[1.05] group-hover:brightness-105"
            loading="lazy"
          />
          <div className="media-scrim absolute inset-x-0 bottom-0 flex items-center justify-between px-3 py-2.5">
            <span className="font-mono text-micro text-fg/90">
              {project.index} / {project.category}
            </span>
            <span className="inline-flex size-7 items-center justify-center rounded-full border border-white/15 bg-black/50 text-fg opacity-0 backdrop-blur-md transition-all duration-[360ms] ease-[var(--ease-spring)] translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5 px-2.5 py-3">
          <div className="space-y-2">
            <div className="flex min-w-0 flex-wrap items-start justify-between gap-2">
              <h3 className="min-w-0 flex-1 break-words font-display text-xl text-fg transition-transform duration-[420ms] ease-[var(--ease-spring)] group-hover:translate-x-0.5">
                {project.title}
              </h3>
              <span
                className={cn(
                  "shrink-0 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-micro tracking-wide transition-colors duration-300 group-hover:border-white/25",
                  statusTone[project.status],
                )}
              >
                {project.statusLabel}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
          </div>
          {!project.hideCaseStudy ? (
            <p className="inline-flex items-center gap-1 font-mono text-xs text-subtle transition-colors duration-300 group-hover:text-fg">
              <span>Open case study</span>
              <ArrowUpRight className="size-3.5 transition-transform duration-[360ms] ease-[var(--ease-spring)] group-hover:translate-x-1 group-hover:-translate-y-1" />
            </p>
          ) : (
            <p className="inline-flex items-center gap-1 font-mono text-xs text-subtle transition-colors duration-300 group-hover:text-fg">
              <span>Visit project</span>
              <ArrowUpRight className="size-3.5 transition-transform duration-[360ms] ease-[var(--ease-spring)] group-hover:translate-x-1 group-hover:-translate-y-1" />
            </p>
          )}
        </div>
      </article>
    </Wrapper>
  );
}
