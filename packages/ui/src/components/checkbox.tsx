import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { cn, focusRingClassName } from "../lib/class-names";

export type CheckboxProps = ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;

export const Checkbox = forwardRef<ComponentRef<typeof CheckboxPrimitive.Root>, CheckboxProps>(function Checkbox(
  { className, ...props },
  ref,
) {
  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        "peer grid size-4 shrink-0 cursor-pointer place-items-center border border-crt-primary-muted bg-crt-background",
        "transition-colors duration-75 hover:border-crt-primary",
        "data-[state=checked]:border-crt-primary data-[state=checked]:bg-crt-primary data-[state=checked]:glow-box",
        "data-[state=indeterminate]:border-crt-primary",
        "disabled:cursor-not-allowed disabled:opacity-40",
        focusRingClassName,
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="group grid place-items-center text-crt-background">
        <svg viewBox="0 0 10 10" className="size-2.5 group-data-[state=indeterminate]:hidden" aria-hidden="true">
          <path d="M1.5 5.5 L4 8 L8.5 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
        <span className="hidden h-0.5 w-2 bg-crt-primary group-data-[state=indeterminate]:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
});
