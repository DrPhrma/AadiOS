import { nav, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg px-4 pt-12 pb-8 sm:px-6 lg:px-8">
      <div className="aurora-horizon pointer-events-none absolute inset-x-0 top-0 h-40 opacity-70" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <div className="grid gap-8 border-b border-line pb-8 sm:grid-cols-3">
          <div className="space-y-2">
            <p className="kicker text-fg">{site.os}</p>
            <p className="text-sm text-muted">{site.support}</p>
          </div>

          <div className="space-y-2">
            <p className="kicker">Navigation</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-xs text-muted">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="transition-colors hover:text-fg">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 sm:text-right">
            <p className="kicker">Connect</p>
            <p className="font-mono text-xs text-muted">
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline text-fg"
              >
                GitHub
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs">
            © {site.year} {site.name}. Built with curiosity.
          </p>
          <p className="font-mono text-xs text-subtle">
            Still building. · {site.os}
          </p>
        </div>

        <p
          aria-hidden="true"
          className="select-none text-center font-display text-[clamp(3.25rem,13vw,9.5rem)] leading-[0.88] tracking-tight text-fg/90"
        >
          Still building.
        </p>
      </div>
    </footer>
  );
}
