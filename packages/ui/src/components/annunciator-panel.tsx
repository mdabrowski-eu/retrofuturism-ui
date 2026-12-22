import { useCallback, useEffect, useState, type HTMLAttributes } from "react";
import {
  acknowledgeAlarms,
  isUnacknowledgedAlarm,
  mostSevereUnacknowledgedState,
  pruneClearedAcknowledgements,
  type Acknowledgements,
  type Annunciator,
  type AnnunciatorState,
} from "../lib/annunciator-acknowledgement";
import { cn, focusRingClassName } from "../lib/class-names";

export type { Annunciator, AnnunciatorState };

export interface AnnunciatorPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  annunciators: readonly Annunciator[];
  columns?: number;
  /** Adds a MASTER CAUTION button that flashes while any alarm is unacknowledged and acknowledges all on press. */
  showMasterCaution?: boolean;
  onAcknowledge?: (acknowledgedIds: string[]) => void;
  /** Accessible name of the lamp group. */
  label?: string;
}

const lampStateClassNames: Record<AnnunciatorState, string> = {
  off: "border-crt-dim bg-crt-background text-crt-dim",
  nominal: "border-crt-primary-muted bg-crt-primary/15 text-crt-primary glow-text",
  warning: "border-crt-warning bg-crt-warning text-crt-background glow-box [--rf-glow-color:var(--rf-warning)]",
  critical: "border-crt-critical bg-crt-critical text-crt-background glow-box [--rf-glow-color:var(--rf-critical)]",
};

const lampStateDescriptions: Record<AnnunciatorState, string> = {
  off: "off",
  nominal: "normal",
  warning: "caution",
  critical: "alarm",
};

function useAcknowledgements(annunciators: readonly Annunciator[], onAcknowledge?: (ids: string[]) => void) {
  const [acknowledgements, setAcknowledgements] = useState<Acknowledgements>(() => new Map());

  useEffect(() => {
    setAcknowledgements((current) => pruneClearedAcknowledgements(current, annunciators));
  }, [annunciators]);

  const acknowledge = useCallback(
    (targets: readonly Annunciator[]) => {
      const pending = targets.filter((annunciator) => isUnacknowledgedAlarm(annunciator, acknowledgements));
      if (pending.length === 0) return;
      setAcknowledgements((current) => acknowledgeAlarms(current, pending));
      onAcknowledge?.(pending.map(({ id }) => id));
    },
    [acknowledgements, onAcknowledge],
  );

  return { acknowledgements, acknowledge };
}

interface LampProps {
  annunciator: Annunciator;
  isUnacknowledged: boolean;
  onAcknowledge: () => void;
}

function Lamp({ annunciator, isUnacknowledged, onAcknowledge }: LampProps) {
  const stateDescription = `${lampStateDescriptions[annunciator.state]}${isUnacknowledged ? ", unacknowledged" : ""}`;
  return (
    <button
      type="button"
      onClick={onAcknowledge}
      aria-label={`${annunciator.label}: ${stateDescription}`}
      className={cn(
        "flex min-h-12 cursor-pointer items-center justify-center border px-2 py-1.5 text-center text-[10px] font-bold uppercase leading-tight tracking-widest",
        lampStateClassNames[annunciator.state],
        isUnacknowledged && "motion-safe:animate-crt-blink",
        focusRingClassName,
      )}
    >
      {annunciator.label}
    </button>
  );
}

function MasterCautionButton({ severity, onAcknowledgeAll }: { severity?: AnnunciatorState; onAcknowledgeAll: () => void }) {
  const isActive = severity !== undefined;
  return (
    <button
      type="button"
      onClick={onAcknowledgeAll}
      aria-label={isActive ? `Master caution active: acknowledge all ${lampStateDescriptions[severity]}s` : "Master caution: no active alarms"}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center border-2 px-4 py-2 text-[11px] font-bold uppercase leading-tight tracking-[0.2em]",
        lampStateClassNames[severity ?? "off"],
        isActive && "motion-safe:animate-crt-blink",
        focusRingClassName,
      )}
    >
      <span>Master</span>
      <span>{severity === "critical" ? "Alarm" : "Caution"}</span>
    </button>
  );
}

/** A grid of labelled warning lamps. Alarms flash until acknowledged by pressing the lamp or MASTER CAUTION. */
export function AnnunciatorPanel({
  annunciators,
  columns = 4,
  showMasterCaution = true,
  onAcknowledge,
  label = "Annunciator panel",
  className,
  ...props
}: AnnunciatorPanelProps) {
  const { acknowledgements, acknowledge } = useAcknowledgements(annunciators, onAcknowledge);
  const severity = mostSevereUnacknowledgedState(annunciators, acknowledgements);

  return (
    <div className={cn("flex items-stretch gap-3 font-crt", className)} {...props}>
      {showMasterCaution && <MasterCautionButton severity={severity} onAcknowledgeAll={() => acknowledge(annunciators)} />}
      <div role="group" aria-label={label} className="grid flex-1 gap-1.5" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
        {annunciators.map((annunciator) => (
          <Lamp
            key={annunciator.id}
            annunciator={annunciator}
            isUnacknowledged={isUnacknowledgedAlarm(annunciator, acknowledgements)}
            onAcknowledge={() => acknowledge([annunciator])}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="assertive">
        {severity ? `Unacknowledged ${lampStateDescriptions[severity]}` : ""}
      </p>
    </div>
  );
}
