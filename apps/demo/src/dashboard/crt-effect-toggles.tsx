import { Label, Switch, Tooltip, TooltipContent, TooltipTrigger, useCRT, type CRTEffectName } from "@michal.dabrowski/retrofuturism-ui";
import { useId } from "react";

const TOGGLEABLE_EFFECTS: ReadonlyArray<{ effectName: CRTEffectName; label: string; description: string }> = [
  { effectName: "scanlines", label: "Scanlines", description: "Raster scanline overlay" },
  { effectName: "flicker", label: "Flicker", description: "Phosphor brightness flicker (off with reduced motion)" },
];

export function CrtEffectToggles() {
  return (
    <div className="flex items-center gap-4">
      {TOGGLEABLE_EFFECTS.map((effect) => (
        <CrtEffectToggle key={effect.effectName} {...effect} />
      ))}
    </div>
  );
}

function CrtEffectToggle({ effectName, label, description }: (typeof TOGGLEABLE_EFFECTS)[number]) {
  const { effects, setEffect } = useCRT();
  const switchId = useId();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex items-center gap-2">
          <Switch
            id={switchId}
            checked={effects[effectName]}
            onCheckedChange={(isEnabled) => setEffect(effectName, isEnabled)}
          />
          <Label htmlFor={switchId}>{label}</Label>
        </div>
      </TooltipTrigger>
      <TooltipContent>{description}</TooltipContent>
    </Tooltip>
  );
}
