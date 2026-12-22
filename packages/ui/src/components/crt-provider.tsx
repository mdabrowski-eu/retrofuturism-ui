import { createContext, useCallback, useContext, useMemo, type HTMLAttributes } from "react";
import { useControllableState } from "../hooks/use-controllable-state";
import { cn } from "../lib/class-names";
import { CRTEffectLayers, DEFAULT_CRT_EFFECTS, type CRTEffectSettings } from "./crt-effect-layers";

export type CRTEffectName = keyof CRTEffectSettings;

export interface CRTContextValue {
  effects: CRTEffectSettings;
  setEffect: (effectName: CRTEffectName, isEnabled: boolean) => void;
  toggleEffect: (effectName: CRTEffectName) => void;
}

const CRTContext = createContext<CRTContextValue | null>(null);

export interface CRTProviderProps extends HTMLAttributes<HTMLDivElement> {
  effects?: CRTEffectSettings;
  defaultEffects?: Partial<CRTEffectSettings>;
  onEffectsChange?: (effects: CRTEffectSettings) => void;
}

function useCRTEffectsState({ effects, defaultEffects, onEffectsChange }: CRTProviderProps): CRTContextValue {
  const [activeEffects, setActiveEffects] = useControllableState({
    value: effects,
    defaultValue: { ...DEFAULT_CRT_EFFECTS, ...defaultEffects },
    onChange: onEffectsChange,
  });
  const setEffect = useCallback(
    (effectName: CRTEffectName, isEnabled: boolean) => setActiveEffects({ ...activeEffects, [effectName]: isEnabled }),
    [activeEffects, setActiveEffects],
  );
  const toggleEffect = useCallback(
    (effectName: CRTEffectName) => setEffect(effectName, !activeEffects[effectName]),
    [activeEffects, setEffect],
  );
  return useMemo(() => ({ effects: activeEffects, setEffect, toggleEffect }), [activeEffects, setEffect, toggleEffect]);
}

/** Root surface for the design system: CRT overlay (scanlines, vignette, flicker) and glow toggle. */
export function CRTProvider({ effects, defaultEffects, onEffectsChange, className, children, ...props }: CRTProviderProps) {
  const contextValue = useCRTEffectsState({ effects, defaultEffects, onEffectsChange });
  const { scanlines, vignette, flicker, glow } = contextValue.effects;

  return (
    <CRTContext.Provider value={contextValue}>
      <div
        data-rf-root=""
        data-crt-glow={glow ? "on" : "off"}
        className={cn("relative min-h-dvh bg-crt-background font-crt text-crt-primary antialiased", className)}
        {...props}
      >
        {children}
        <CRTEffectLayers scanlines={scanlines} vignette={vignette} flicker={flicker} positioning="fixed" />
      </div>
    </CRTContext.Provider>
  );
}

export function useOptionalCRT(): CRTContextValue | null {
  return useContext(CRTContext);
}

export function useCRT(): CRTContextValue {
  const contextValue = useContext(CRTContext);
  if (!contextValue) throw new Error("useCRT must be used inside <CRTProvider>.");
  return contextValue;
}
