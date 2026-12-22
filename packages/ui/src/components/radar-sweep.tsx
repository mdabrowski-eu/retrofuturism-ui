import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "../lib/class-names";
import { polarToCartesian } from "../lib/polar";
import { clamp } from "../lib/range";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";

export interface RadarContact {
  id: string;
  /** Degrees clockwise from north (12 o'clock). */
  bearingDegrees: number;
  /** Distance from the centre, from 0 (centre) to 1 (edge). */
  distance: number;
  label?: string;
  tone?: SignalTone;
}

export interface RadarSweepProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  contacts: readonly RadarContact[];
  sweepPeriodSeconds?: number;
  rings?: number;
  showContactLabels?: boolean;
  /** Accessible name of the scope, e.g. "Proximity radar". */
  label: string;
}

const SCOPE_CENTER = { x: 50, y: 50 };
const SCOPE_RADIUS = 48;
const BEARING_TICK_STEP_DEGREES = 30;

/** Negative delay phase-shifts the decay animation so the blip is brightest right as the beam crosses it. */
function blipAnimationDelaySeconds(bearingDegrees: number, sweepPeriodSeconds: number): number {
  const normalizedBearing = ((bearingDegrees % 360) + 360) % 360;
  return (normalizedBearing / 360 - 1) * sweepPeriodSeconds;
}

function ScopeGraticule({ rings }: { rings: number }) {
  const bearingTicks = Array.from({ length: 360 / BEARING_TICK_STEP_DEGREES }, (_, index) => index * BEARING_TICK_STEP_DEGREES);
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full text-crt-dim">
      {Array.from({ length: rings }, (_, index) => (
        <circle key={index} cx={50} cy={50} r={(SCOPE_RADIUS * (index + 1)) / rings} fill="none" stroke="currentColor" strokeWidth={0.4} />
      ))}
      <path d="M50 2 V98 M2 50 H98" stroke="currentColor" strokeWidth={0.3} />
      {bearingTicks.map((bearing) => {
        const inner = polarToCartesian(SCOPE_CENTER, SCOPE_RADIUS - 2.5, bearing);
        const outer = polarToCartesian(SCOPE_CENTER, SCOPE_RADIUS, bearing);
        return <line key={bearing} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="currentColor" strokeWidth={0.6} />;
      })}
    </svg>
  );
}

interface RadarBlipProps {
  contact: RadarContact;
  sweepPeriodSeconds: number;
  showLabel: boolean;
}

function RadarBlip({ contact, sweepPeriodSeconds, showLabel }: RadarBlipProps) {
  const position = polarToCartesian(SCOPE_CENTER, clamp(contact.distance, 0, 1) * SCOPE_RADIUS, contact.bearingDegrees);
  return (
    <span
      aria-hidden="true"
      className={cn("rf-radar-blip absolute flex items-center gap-1", signalToneTextClassNames[contact.tone ?? "nominal"])}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        animationDelay: `${blipAnimationDelaySeconds(contact.bearingDegrees, sweepPeriodSeconds)}s`,
      }}
    >
      <span className="size-1.5 -translate-x-1/2 -translate-y-1/2 bg-current glow-box" />
      {showLabel && contact.label && (
        <span className="-translate-y-1/2 text-[9px] uppercase leading-none tracking-wider">{contact.label}</span>
      )}
    </span>
  );
}

function describeContact(contact: RadarContact): string {
  const distancePercent = Math.round(clamp(contact.distance, 0, 1) * 100);
  return `${contact.label ?? contact.id}: bearing ${Math.round(contact.bearingDegrees)}°, range ${distancePercent}%`;
}

/** A rotating radar scope; blips flare as the beam passes and fade until the next sweep. Pure CSS animation. */
export function RadarSweep({
  contacts,
  sweepPeriodSeconds = 4,
  rings = 4,
  showContactLabels = true,
  label,
  className,
  style,
  ...props
}: RadarSweepProps) {
  const sweepStyle = { "--rf-sweep-period": `${sweepPeriodSeconds}s`, ...style } as CSSProperties;

  return (
    <div className={cn("relative aspect-square w-64 font-crt", className)} style={sweepStyle} {...props}>
      <div
        role="img"
        aria-label={`${label}: ${contacts.length} contacts`}
        className="absolute inset-0 overflow-hidden rounded-full border border-crt-primary-muted bg-crt-background text-crt-primary glow-box"
      >
        <ScopeGraticule rings={rings} />
        <div aria-hidden="true" className="rf-radar-sweep absolute inset-0 rounded-full opacity-70" />
        {contacts.map((contact) => (
          <RadarBlip key={contact.id} contact={contact} sweepPeriodSeconds={sweepPeriodSeconds} showLabel={showContactLabels} />
        ))}
      </div>
      <ul className="sr-only">
        {contacts.map((contact) => (
          <li key={contact.id}>{describeContact(contact)}</li>
        ))}
      </ul>
    </div>
  );
}
