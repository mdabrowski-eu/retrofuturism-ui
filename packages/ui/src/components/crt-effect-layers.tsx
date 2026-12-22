import { cn } from "../lib/class-names";

export interface CRTEffectSettings {
  scanlines: boolean;
  vignette: boolean;
  flicker: boolean;
  glow: boolean;
}

export const DEFAULT_CRT_EFFECTS: CRTEffectSettings = {
  scanlines: true,
  vignette: true,
  flicker: false,
  glow: true,
};

interface CRTEffectLayersProps extends Omit<CRTEffectSettings, "glow"> {
  /** `fixed` overlays the whole viewport (including portals); `absolute` stays inside the parent. */
  positioning: "fixed" | "absolute";
}

export function CRTEffectLayers({ scanlines, vignette, flicker, positioning }: CRTEffectLayersProps) {
  if (!scanlines && !vignette && !flicker) return null;
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none inset-0", positioning === "fixed" ? "fixed z-[100]" : "absolute z-10")}
    >
      {scanlines && <div className="rf-scanlines absolute inset-0" />}
      {vignette && <div className="rf-vignette absolute inset-0" />}
      {flicker && <div className="rf-flicker absolute inset-0" />}
    </div>
  );
}
