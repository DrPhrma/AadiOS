import { cn } from "@/lib/cn";

export function MediaFrame({
  src,
  alt,
  caption,
  className,
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn("group", className)}>
      <div className="liquid-glass liquid-glass-hover overflow-hidden rounded-xl">
        <div className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="size-1.5 shrink-0 rounded-full bg-signal/80" />
            <span className="truncate font-mono text-micro text-muted">
              {caption ?? src}
            </span>
          </div>
          <span className="font-mono text-micro text-subtle">FRAME</span>
        </div>
        <div className="relative aspect-16/9 overflow-hidden bg-bg-raised">
          <img
            src={src}
            alt={alt}
            className="size-full object-cover transition-[transform,filter] duration-[var(--motion-slow)] ease-[var(--ease-spring)] group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
      </div>
    </figure>
  );
}
