import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "../lib/class-names";

export const badgeVariants = cva(
  "inline-flex items-center gap-1 border px-1.5 py-0.5 font-crt text-[10px] font-semibold uppercase leading-none tracking-widest tabular-nums",
  {
    variants: {
      variant: {
        default: "border-crt-primary bg-crt-primary text-crt-background",
        outline: "border-crt-primary text-crt-primary glow-text",
        muted: "border-crt-dim text-crt-primary-muted",
        warning: "border-crt-warning bg-crt-warning text-crt-background",
        critical: "border-crt-critical bg-crt-critical text-crt-background",
      },
      blinking: {
        true: "motion-safe:animate-crt-blink",
        false: "",
      },
    },
    defaultVariants: { variant: "default", blinking: false },
  },
);

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, blinking, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, blinking }), className)} {...props} />;
}
