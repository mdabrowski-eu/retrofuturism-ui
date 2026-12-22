import type { ReactNode } from "react";
import { cn } from "../lib/class-names";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";

interface MeterReadoutProps {
  label: ReactNode;
  value: ReactNode;
  tone: SignalTone;
  className?: string;
}

/** Label on the left, tone-coloured reading on the right. Shared by every gauge-like component. */
export function MeterReadout({ label, value, tone, className }: MeterReadoutProps) {
  if (label === undefined && value === undefined) return null;
  return (
    <div className={cn("flex items-baseline justify-between gap-3 text-[11px] uppercase tracking-widest", className)}>
      {label !== undefined && <span className="text-crt-primary-muted">{label}</span>}
      {value !== undefined && (
        <span className={cn("font-semibold tabular-nums", signalToneTextClassNames[tone])}>{value}</span>
      )}
    </div>
  );
}

export function stringOrUndefined(node: ReactNode): string | undefined {
  return typeof node === "string" || typeof node === "number" ? String(node) : undefined;
}
