import { cva } from "class-variance-authority";
import { Dialog as DialogPrimitive } from "radix-ui";
import {
  createContext,
  forwardRef,
  useContext,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type HTMLAttributes,
} from "react";
import { createCrtPowerOnTimeline } from "../animations/crt-transitions";
import { useMergedRefs } from "../hooks/use-merged-refs";
import { useMountAnimationRef } from "../hooks/use-mount-animation-ref";
import { cn, focusRingClassName } from "../lib/class-names";

export type DialogVariant = "default" | "hazard";

const DialogVariantContext = createContext<DialogVariant>("default");

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogPortal = DialogPrimitive.Portal;

export const DialogOverlay = forwardRef<
  ComponentRef<typeof DialogPrimitive.Overlay>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(function DialogOverlay({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={cn(
        "fixed inset-0 z-50 bg-crt-background/80 backdrop-blur-[1px]",
        "motion-safe:data-[state=open]:animate-crt-fade-in motion-safe:data-[state=closed]:animate-crt-fade-out",
        className,
      )}
      {...props}
    />
  );
});

const dialogContentVariants = cva(
  cn(
    "fixed left-1/2 top-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2",
    "gap-5 overflow-y-auto border bg-crt-background p-6 font-crt glow-box outline-hidden",
    "motion-safe:data-[state=closed]:animate-crt-off",
  ),
  {
    variants: {
      variant: {
        default: "border-crt-primary text-crt-primary",
        hazard: "border-crt-warning text-crt-warning [--rf-glow-color:var(--rf-warning)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface DialogContentProps extends ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  variant?: DialogVariant;
  hideCloseButton?: boolean;
}

export const DialogContent = forwardRef<ComponentRef<typeof DialogPrimitive.Content>, DialogContentProps>(
  function DialogContent({ className, variant = "default", hideCloseButton = false, children, ...props }, forwardedRef) {
    const powerOnRef = useMountAnimationRef(createCrtPowerOnTimeline);
    const mergedRef = useMergedRefs(forwardedRef, powerOnRef);

    return (
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
          ref={mergedRef}
          data-variant={variant}
          className={cn(dialogContentVariants({ variant }), className)}
          {...props}
        >
          <DialogVariantContext.Provider value={variant}>
            {children}
            {!hideCloseButton && <DialogCornerCloseButton />}
          </DialogVariantContext.Provider>
        </DialogPrimitive.Content>
      </DialogPortal>
    );
  },
);

const closeButtonHoverClassNames: Record<DialogVariant, string> = {
  default: "hover:bg-crt-primary hover:text-crt-background",
  hazard: "hover:bg-crt-warning hover:text-crt-background",
};

function DialogCornerCloseButton() {
  const variant = useContext(DialogVariantContext);
  return (
    <DialogPrimitive.Close
      className={cn(
        "absolute right-2 top-1.5 cursor-pointer bg-crt-background px-1.5 py-0.5 text-xs tracking-widest transition-colors duration-75",
        closeButtonHoverClassNames[variant],
        focusRingClassName,
      )}
    >
      [X]<span className="sr-only">Close</span>
    </DialogPrimitive.Close>
  );
}

export interface DialogHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Text shown inside the diagonal hazard band when the dialog uses `variant="hazard"`. */
  hazardLabel?: string;
}

export function DialogHeader({ className, hazardLabel = "Warning", children, ...props }: DialogHeaderProps) {
  const variant = useContext(DialogVariantContext);
  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      {variant === "hazard" && <HazardBand label={hazardLabel} />}
      {children}
    </div>
  );
}

function HazardBand({ label }: { label: string }) {
  return (
    <div aria-hidden="true" className="relative -mx-6 -mt-6 mb-2 flex h-8 items-center justify-center border-b border-crt-warning">
      <div className="hazard-stripes absolute inset-0 text-crt-warning opacity-90" />
      <span className="relative bg-crt-background px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.3em] glow-text">
        {label}
      </span>
    </div>
  );
}

export function DialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props} />;
}

export const DialogTitle = forwardRef<
  ComponentRef<typeof DialogPrimitive.Title>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(function DialogTitle({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn("pr-8 text-base font-bold uppercase tracking-widest glow-text", className)}
      {...props}
    />
  );
});

export const DialogDescription = forwardRef<
  ComponentRef<typeof DialogPrimitive.Description>,
  ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(function DialogDescription({ className, ...props }, ref) {
  const variant = useContext(DialogVariantContext);
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn(
        "text-xs leading-relaxed",
        variant === "hazard" ? "text-crt-warning/80" : "text-crt-primary-muted",
        className,
      )}
      {...props}
    />
  );
});
