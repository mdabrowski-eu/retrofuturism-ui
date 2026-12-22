import { Label, Switch, useCRT, type CRTEffectName } from "@michal.dabrowski/retrofuturism-ui";

const EFFECT_NAMES: CRTEffectName[] = ["scanlines", "vignette", "flicker", "glow"];

// Requires <CRTProvider> at the root; it renders the full-screen CRT overlay.
export default function CRTProviderExample() {
  const { effects, setEffect } = useCRT();

  return (
    <div className="flex flex-wrap gap-6">
      {EFFECT_NAMES.map((effectName) => (
        <div key={effectName} className="flex items-center gap-2">
          <Switch
            id={`effect-${effectName}`}
            checked={effects[effectName]}
            onCheckedChange={(isEnabled) => setEffect(effectName, isEnabled)}
          />
          <Label htmlFor={`effect-${effectName}`}>{effectName}</Label>
        </div>
      ))}
    </div>
  );
}
