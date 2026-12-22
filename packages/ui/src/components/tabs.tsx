import { Tabs as TabsPrimitive } from "radix-ui";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { cn, focusRingClassName } from "../lib/class-names";

export const Tabs = TabsPrimitive.Root;

export const TabsList = forwardRef<
  ComponentRef<typeof TabsPrimitive.List>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(function TabsList({ className, ...props }, ref) {
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn("inline-flex items-stretch border border-crt-dim font-crt", className)}
      {...props}
    />
  );
});

export const TabsTrigger = forwardRef<
  ComponentRef<typeof TabsPrimitive.Trigger>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(function TabsTrigger({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 border-r border-crt-dim px-4 py-2 last:border-r-0",
        "text-xs font-semibold uppercase tracking-widest text-crt-primary-muted transition-colors duration-75",
        "hover:bg-crt-primary/10 hover:text-crt-primary",
        "data-[state=active]:bg-crt-primary data-[state=active]:text-crt-background data-[state=active]:glow-box",
        "disabled:pointer-events-none disabled:opacity-40",
        focusRingClassName,
        className,
      )}
      {...props}
    />
  );
});

export const TabsContent = forwardRef<
  ComponentRef<typeof TabsPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(function TabsContent({ className, ...props }, ref) {
  return (
    <TabsPrimitive.Content
      ref={ref}
      className={cn("mt-4 motion-safe:data-[state=active]:animate-crt-fade-in", focusRingClassName, className)}
      {...props}
    />
  );
});
