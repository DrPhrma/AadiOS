import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { Button } from "@/components/ui/button";
import { MediaFrame } from "@/components/ui/media-frame";
import { type Project, statusTone } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

export function ProjectCaseStudy({ project }: { project: Project }) {
  const github = project.github || site.githubUrl;

  return (
    <div className="relative min-h-dvh bg-bg text-fg">
      <div className="aurora-horizon pointer-events-none fixed inset-x-0 top-0 h-[480px]" />
      <div className="site-grid pointer-events-none fixed inset-0 opacity-70" />
      <Navigation />
      <main id="main" className="relative px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <article className="mx-auto w-full max-w-6xl">
          <p className="kicker">
            <Link to="/" className="link-underline text-fg">
              AADI.OS
            </Link>
            <span className="text-subtle"> / work / {project.slug}</span>
          </p>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs text-muted">
                {project.index} · {project.category}
              </p>
              <h1 className="mt-2 font-display text-3xl text-fg sm:text-display">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                {project.summary}
              </p>
            </div>
            <p
              className={cn(
                "liquid-glass w-fit rounded-full px-3.5 py-1 font-mono text-xs",
                statusTone[project.status],
              )}
            >
              {project.statusLabel}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="ghost">
              <a href="/AadiOS/#work">
                <ArrowLeft className="size-4" />
                All work
              </a>
            </Button>
            {project.demo ? (
              <Button asChild>
                <a href={project.demo} target="_blank" rel="noreferrer noopener">
                  Live site
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            ) : null}
            {github ? (
              <Button asChild variant="ghost">
                <a href={github} target="_blank" rel="noreferrer noopener">
                  GitHub
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            ) : (
              <Button asChild variant="ghost">
                <a href="/AadiOS/#contact">GitHub</a>
              </Button>
            )}
          </div>

          {project.stills.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {project.stills.map((still) => (
                <MediaFrame
                  key={still.src + still.caption}
                  src={still.src}
                  alt={still.alt}
                  caption={still.caption}
                />
              ))}
            </div>
          ) : null}

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-10">
              <Block kicker="Overview" title={project.purpose}>
                {project.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Block>

              {project.architecture ? (
                <Block kicker="Architecture" title="Modules, not a monolith.">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {project.architecture.map((node, i) => (
                      <li
                        key={node.name}
                        className="liquid-glass rounded-xl p-4"
                      >
                        <p className="font-mono text-micro text-muted">
                          {String(i + 1).padStart(2, "0")}
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-fg">{node.name}</p>
                        <p className="mt-1 text-sm text-muted">{node.detail}</p>
                      </li>
                    ))}
                  </ul>
                </Block>
              ) : null}

              <Block kicker="Journey" title="How it actually moved.">
                <ol className="relative space-y-0 border-l border-line pl-6">
                  {project.journey.map((step) => (
                    <li key={step.phase} className="relative pb-7 last:pb-0">
                      <span className="absolute -left-[29px] top-1.5 size-2 rounded-full bg-fg shadow-[0_0_10px_rgba(215,221,230,0.7)]" />
                      <p className="font-mono text-xs tracking-wide text-fg">
                        {step.phase}
                      </p>
                      <p className="mt-1.5 text-sm text-muted">{step.text}</p>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block kicker="Challenges" title="What broke, and what that taught.">
                <ul className="space-y-3">
                  {project.challenges.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-white/25 pl-4 text-sm text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="liquid-glass rounded-xl p-5">
                <p className="kicker">Stack / concepts</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-micro text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="liquid-glass rounded-xl p-5">
                <p className="kicker">Honesty</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.honesty}
                </p>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

function Block({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <p className="kicker">{kicker}</p>
      <h2 className="mt-2 font-display text-2xl text-fg">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}
