import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const RETRO_COLOR_TOKENS = [
  "crt-background",
  "crt-surface",
  "crt-primary",
  "crt-primary-muted",
  "crt-dim",
  "crt-warning",
  "crt-critical",
];

const RETRO_ANIMATION_TOKENS = [
  "crt-blink",
  "crt-off",
  "crt-wipe-down",
  "crt-wipe-right",
  "crt-fade-in",
  "crt-fade-out",
  "crt-line-in",
  "crt-byte-flash",
];

const mergeTailwindClasses = extendTailwindMerge({
  extend: {
    theme: {
      color: RETRO_COLOR_TOKENS,
      font: ["crt"],
      animate: RETRO_ANIMATION_TOKENS,
    },
  },
});

export function cn(...classValues: ClassValue[]): string {
  return mergeTailwindClasses(clsx(classValues));
}

export const focusRingClassName =
  "outline-hidden focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-crt-primary";

export const fieldClassName = cn(
  "w-full border border-crt-dim bg-crt-background px-3 py-2 font-crt text-sm text-crt-primary tabular-nums",
  "caret-crt-primary placeholder:uppercase placeholder:tracking-wider placeholder:text-crt-primary-muted/50",
  "outline-hidden transition-colors duration-75 hover:border-crt-primary-muted",
  "focus-visible:border-crt-primary focus-visible:glow-box",
  "disabled:cursor-not-allowed disabled:opacity-40",
  "aria-invalid:border-crt-critical aria-invalid:[--rf-glow-color:var(--rf-critical)]",
);
