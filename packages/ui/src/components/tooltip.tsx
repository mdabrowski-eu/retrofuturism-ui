import { Tooltip as TooltipPrimitive } from "radix-ui";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { cn } from "../lib/class-names";

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export const TooltipContent = forwardRef<
  ComponentRef<typeof TooltipPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(function TooltipContent({ className, sideOffset = 6, ...props }, ref) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(
          "z-50 max-w-64 border border-crt-primary bg-crt-background px-2 py-1 font-crt text-[11px] uppercase tracking-wider text-crt-primary glow-box",
          "motion-safe:data-[state=delayed-open]:animate-crt-wipe-right motion-safe:data-[state=instant-open]:animate-crt-wipe-right",
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
});
