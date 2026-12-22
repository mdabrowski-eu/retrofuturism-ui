import { forwardRef, useRef, type HTMLAttributes, type ReactNode } from "react";
import { createHorizontalWipeTween } from "../animations/crt-transitions";
import { useMergedRefs } from "../hooks/use-merged-refs";
import { cn } from "../lib/class-names";
import { useGSAP } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/reduced-motion";
import { noticeToneClassNames, type NoticeTone } from "../lib/signal-tone";

const DEFAULT_TONE_ICONS: Record<NoticeTone, string> = {
  info: "i",
  warning: "!",
  critical: "!!",
};

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: NoticeTone;
  /** Adds a diagonal hazard stripe along the leading edge. */
  hazard?: boolean;
  /** Plays a GSAP scanline wipe when the alert mounts. */
  animateIn?: boolean;
  icon?: ReactNode;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { className, tone = "info", hazard = false, animateIn = true, icon, children, ...props },
  forwardedRef,
) {
  const alertRef = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRefs(forwardedRef, alertRef);

  useGSAP(
    () => {
      if (animateIn && alertRef.current && !prefersReducedMotion()) createHorizontalWipeTween(alertRef.current);
    },
    { scope: alertRef },
  );

  return (
    <div
      ref={mergedRef}
      role={tone === "info" ? "status" : "alert"}
      className={cn(
        "relative grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border bg-crt-background/60 py-3 pr-4 font-crt text-xs",
        hazard ? "pl-6" : "pl-4",
        noticeToneClassNames[tone],
        className,
      )}
      {...props}
    >
      {hazard && <span aria-hidden="true" className="hazard-stripes absolute inset-y-0 left-0 w-3" />}
      <AlertIcon>{icon ?? DEFAULT_TONE_ICONS[tone]}</AlertIcon>
      <div className="flex min-w-0 flex-col gap-1">{children}</div>
    </div>
  );
});

function AlertIcon({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="grid h-5 min-w-5 place-items-center bg-current px-1 text-[10px] font-bold leading-none"
    >
      <span className="text-crt-background">{children}</span>
    </span>
  );
}

export function AlertTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h5 className={cn("text-xs font-bold uppercase leading-5 tracking-widest glow-text", className)} {...props} />
  );
}

export function AlertDescription({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("text-xs leading-relaxed opacity-80", className)} {...props} />;
}
