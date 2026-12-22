import type { HTMLAttributes, ReactNode } from "react";
import { useInertWhile } from "../hooks/use-inert-while";
import { useStaticNoise } from "../hooks/use-static-noise";
import { cn } from "../lib/class-names";

export interface SignalLossProps extends HTMLAttributes<HTMLDivElement> {
  /** While true the content is covered by static and cannot be focused or read. */
  active: boolean;
  message?: ReactNode;
  detail?: ReactNode;
  noiseFramesPerSecond?: number;
}

const NOISE_RESOLUTION = { width: 160, height: 120 };

function SignalLossOverlay({ message, detail, noiseFramesPerSecond }: Pick<SignalLossProps, "message" | "detail"> & { noiseFramesPerSecond: number }) {
  const noiseCanvasRef = useStaticNoise(noiseFramesPerSecond);
  return (
    <div className="absolute inset-0 overflow-hidden bg-crt-background text-crt-primary">
      <canvas
        ref={noiseCanvasRef}
        width={NOISE_RESOLUTION.width}
        height={NOISE_RESOLUTION.height}
        aria-hidden="true"
        className="absolute inset-0 size-full opacity-60 [image-rendering:pixelated]"
      />
      <div aria-hidden="true" className="rf-signal-roll absolute inset-x-0 top-0 h-1/4" />
      <div role="status" className="absolute inset-0 grid place-content-center gap-1 text-center font-crt">
        <span className="border border-current bg-crt-background px-4 py-1.5 text-lg uppercase tracking-[0.3em] glow-text motion-safe:animate-crt-blink">
          {message}
        </span>
        {detail && <span className="bg-crt-background px-2 text-[11px] uppercase tracking-widest text-crt-primary-muted">{detail}</span>}
      </div>
    </div>
  );
}

/** Covers its content with animated static and a "NO SIGNAL" card, e.g. while a feed is offline or reconnecting. */
export function SignalLoss({
  active,
  message = "No signal",
  detail,
  noiseFramesPerSecond = 18,
  className,
  children,
  ...props
}: SignalLossProps) {
  const contentRef = useInertWhile(active);
  return (
    <div className={cn("relative", className)} {...props}>
      <div ref={contentRef} aria-hidden={active || undefined}>
        {children}
      </div>
      {active && <SignalLossOverlay message={message} detail={detail} noiseFramesPerSecond={noiseFramesPerSecond} />}
    </div>
  );
}
