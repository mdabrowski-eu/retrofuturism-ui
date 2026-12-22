import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/class-names";
import { CRTEffectLayers, DEFAULT_CRT_EFFECTS } from "./crt-effect-layers";
import { useOptionalCRT } from "./crt-provider";

export interface CRTFrameProps extends HTMLAttributes<HTMLDivElement> {
  /** Each effect defaults to the surrounding `<CRTProvider>` setting when present. */
  scanlines?: boolean;
  vignette?: boolean;
  flicker?: boolean;
  /** Maker plate engraved into the bottom of the bezel. */
  label?: ReactNode;
  screenClassName?: string;
}

/** A bezel with its own local scanlines, vignette and phosphor glow. */
export const CRTFrame = forwardRef<HTMLDivElement, CRTFrameProps>(function CRTFrame(
  { scanlines, vignette, flicker, label, className, screenClassName, children, ...props },
  ref,
) {
  const inheritedEffects = useOptionalCRT()?.effects ?? DEFAULT_CRT_EFFECTS;

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-1.5 border border-crt-dim bg-[#0d0e0d] p-2.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_8px_24px_rgb(0_0_0/0.6)]",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "relative overflow-hidden border border-black bg-crt-background text-crt-primary glow-box",
          "shadow-[inset_0_0_32px_rgb(0_0_0/0.85)]",
          screenClassName,
        )}
      >
        {children}
        <CRTEffectLayers
          scanlines={scanlines ?? inheritedEffects.scanlines}
          vignette={vignette ?? inheritedEffects.vignette}
          flicker={flicker ?? inheritedEffects.flicker}
          positioning="absolute"
        />
      </div>
      {label !== undefined && (
        <div className="self-end px-1 font-crt text-[9px] uppercase tracking-[0.35em] text-crt-primary-muted/60">
          {label}
        </div>
      )}
    </div>
  );
});
