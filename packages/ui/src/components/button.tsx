import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn, focusRingClassName } from "../lib/class-names";

export const buttonBaseClassName = cn(
  "inline-flex cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border",
  "font-crt font-semibold uppercase tracking-widest transition-colors duration-75",
  "disabled:pointer-events-none disabled:opacity-40",
  focusRingClassName,
);

export const buttonSizeClassNames = {
  sm: "h-7 px-3 text-[11px]",
  md: "h-9 px-4 text-xs",
  lg: "h-11 px-6 text-sm",
  icon: "size-9 text-xs",
};

export const buttonVariants = cva(buttonBaseClassName, {
  variants: {
    variant: {
      default:
        "border-crt-primary bg-crt-primary text-crt-background glow-box hover:bg-crt-primary/80 active:bg-crt-background active:text-crt-primary",
      outline:
        "border-crt-primary bg-transparent text-crt-primary glow-text hover:bg-crt-primary hover:text-crt-background active:bg-crt-primary/70",
      warning:
        "border-crt-warning bg-transparent text-crt-warning glow-text hover:bg-crt-warning hover:text-crt-background focus-visible:outline-crt-warning",
      destructive:
        "border-crt-critical bg-crt-critical text-crt-background glow-box hover:bg-crt-critical/80 active:bg-crt-background active:text-crt-critical focus-visible:outline-crt-critical",
      ghost:
        "border-transparent bg-transparent text-crt-primary-muted hover:border-crt-dim hover:text-crt-primary active:bg-crt-primary/10",
    },
    size: buttonSizeClassNames,
  },
  defaultVariants: { variant: "default", size: "md" },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element (e.g. a link) with button styling instead of a `<button>`. */
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, asChild = false, ...props },
  ref,
) {
  const Component = asChild ? Slot.Root : "button";
  return <Component ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
});
