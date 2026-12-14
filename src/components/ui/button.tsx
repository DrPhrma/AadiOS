import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "liquid-sheen inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,color,box-shadow,transform,opacity] duration-[var(--motion-fast)] ease-[var(--ease-spring)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-40 hover:-translate-y-0.5 active:not-disabled:scale-[0.96]",
  {
    variants: {
      variant: {
        primary:
          "bg-fg text-bg hover:bg-white min-h-11 px-6 text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_24px_-6px_rgba(255,255,255,0.22)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_12px_28px_-6px_rgba(255,255,255,0.32)]",
        ghost:
          "liquid-glass min-h-11 px-6 text-sm text-fg hover:bg-white/[0.09] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_0_1px_rgba(255,255,255,0.24),0_10px_28px_-8px_rgba(0,0,0,0.6)]",
        quiet:
          "min-h-11 px-3 text-sm text-muted hover:text-fg",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Props = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, asChild, ...props }: Props) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant }), className)} {...props} />;
}
