import { cn } from "../lib/class-names";

interface GraticuleProps {
  columns: number;
  rows: number;
  className?: string;
}

/** Measurement grid drawn behind oscilloscope-style traces. */
export function Graticule({ columns, rows, className }: GraticuleProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 opacity-60", className)}
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--rf-dim) 1px, transparent 1px), linear-gradient(to bottom, var(--rf-dim) 1px, transparent 1px)",
        backgroundSize: `${100 / columns}% ${100 / rows}%`,
      }}
    />
  );
}
