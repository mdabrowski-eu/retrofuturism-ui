import { Switch as SwitchPrimitive } from "radix-ui";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { cn, focusRingClassName } from "../lib/class-names";

export type SwitchProps = ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>;

export const Switch = forwardRef<ComponentRef<typeof SwitchPrimitive.Root>, SwitchProps>(function Switch(
  { className, ...props },
  ref,
) {
  return (
    <SwitchPrimitive.Root
      ref={ref}
      className={cn(
        "peer inline-flex h-5 w-10 shrink-0 cursor-pointer items-center border border-crt-primary-muted bg-crt-background p-0.5",
        "transition-colors duration-75 hover:border-crt-primary",
        "data-[state=checked]:border-crt-primary data-[state=checked]:bg-crt-primary data-[state=checked]:glow-box",
        "disabled:cursor-not-allowed disabled:opacity-40",
        focusRingClassName,
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block size-3.5 bg-crt-primary-muted transition-transform duration-100 ease-[steps(3)]",
          "data-[state=checked]:translate-x-5 data-[state=checked]:bg-crt-background",
        )}
      />
    </SwitchPrimitive.Root>
  );
});
