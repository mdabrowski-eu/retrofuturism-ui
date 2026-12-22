import { Toast as ToastPrimitive } from "radix-ui";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from "react";
import { cn, focusRingClassName } from "../lib/class-names";
import { noticeToneClassNames, type NoticeTone } from "../lib/signal-tone";
import { buttonVariants } from "./button";

export const ToastProvider = ToastPrimitive.Provider;

export const ToastViewport = forwardRef<
  ComponentRef<typeof ToastPrimitive.Viewport>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(function ToastViewport({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Viewport
      ref={ref}
      className={cn(
        "fixed bottom-0 right-0 z-[60] flex max-h-screen w-full max-w-sm flex-col gap-2 p-4 outline-hidden",
        className,
      )}
      {...props}
    />
  );
});

export interface ToastProps extends ComponentPropsWithoutRef<typeof ToastPrimitive.Root> {
  tone?: NoticeTone;
}

export const Toast = forwardRef<ComponentRef<typeof ToastPrimitive.Root>, ToastProps>(function Toast(
  { className, tone = "info", ...props },
  ref,
) {
  return (
    <ToastPrimitive.Root
      ref={ref}
      className={cn(
        "pointer-events-auto relative grid grid-cols-[1fr_auto] items-start gap-x-3 gap-y-1 border bg-crt-background p-3 font-crt glow-box",
        "motion-safe:data-[state=open]:animate-crt-wipe-right motion-safe:data-[state=closed]:animate-crt-off",
        "data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) data-[swipe=cancel]:translate-x-0",
        "motion-safe:data-[swipe=end]:animate-crt-fade-out",
        noticeToneClassNames[tone],
        className,
      )}
      {...props}
    />
  );
});

export const ToastTitle = forwardRef<
  ComponentRef<typeof ToastPrimitive.Title>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Title>
>(function ToastTitle({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Title
      ref={ref}
      className={cn("col-start-1 text-xs font-bold uppercase tracking-widest glow-text", className)}
      {...props}
    />
  );
});

export const ToastDescription = forwardRef<
  ComponentRef<typeof ToastPrimitive.Description>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Description>
>(function ToastDescription({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Description
      ref={ref}
      className={cn("col-start-1 text-xs leading-relaxed opacity-80", className)}
      {...props}
    />
  );
});

export const ToastAction = forwardRef<
  ComponentRef<typeof ToastPrimitive.Action>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Action>
>(function ToastAction({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Action
      ref={ref}
      className={cn(buttonVariants({ variant: "outline", size: "sm" }), "col-start-1 justify-self-start", className)}
      {...props}
    />
  );
});

export const ToastClose = forwardRef<
  ComponentRef<typeof ToastPrimitive.Close>,
  ComponentPropsWithoutRef<typeof ToastPrimitive.Close>
>(function ToastClose({ className, ...props }, ref) {
  return (
    <ToastPrimitive.Close
      ref={ref}
      className={cn(
        "col-start-2 row-start-1 cursor-pointer text-[11px] tracking-widest opacity-70 hover:opacity-100",
        focusRingClassName,
        className,
      )}
      {...props}
    >
      [X]<span className="sr-only">Dismiss</span>
    </ToastPrimitive.Close>
  );
});
