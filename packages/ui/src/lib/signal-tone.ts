export type SignalTone = "nominal" | "warning" | "critical" | "muted";

export const signalToneTextClassNames: Record<SignalTone, string> = {
  nominal: "text-crt-primary glow-text",
  warning: "text-crt-warning glow-text",
  critical: "text-crt-critical glow-text",
  muted: "text-crt-primary-muted",
};

export type NoticeTone = "info" | "warning" | "critical";

export const noticeToneClassNames: Record<NoticeTone, string> = {
  info: "border-crt-primary text-crt-primary",
  warning: "border-crt-warning text-crt-warning",
  critical: "border-crt-critical text-crt-critical",
};
