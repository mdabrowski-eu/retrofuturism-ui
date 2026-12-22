import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/class-names";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";

export function StatusList({ className, ...props }: HTMLAttributes<HTMLDListElement>) {
  return <dl className={cn("flex flex-col gap-1.5 font-crt", className)} {...props} />;
}

export interface StatusRowProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  label: ReactNode;
  value: ReactNode;
  tone?: SignalTone;
}

/** `LIFE SUPPORT .......... NOMINAL`. Render inside a `<StatusList>`. */
export function StatusRow({ label, value, tone = "nominal", className, ...props }: StatusRowProps) {
  return (
    <div className={cn("flex items-baseline gap-2 text-xs uppercase tracking-widest", className)} {...props}>
      <dt
        className={cn(
          "flex min-w-0 flex-1 items-baseline gap-2 text-crt-primary-muted",
          "after:min-w-6 after:flex-1 after:translate-y-[-0.3em] after:border-b-2 after:border-dotted after:border-crt-dim",
        )}
      >
        <span className="truncate">{label}</span>
      </dt>
      <dd
        className={cn(
          "shrink-0 font-semibold tabular-nums",
          signalToneTextClassNames[tone],
          tone === "critical" && "motion-safe:animate-crt-blink",
        )}
      >
        {value}
      </dd>
    </div>
  );
}
