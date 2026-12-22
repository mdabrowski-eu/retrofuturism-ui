import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "../lib/class-names";

export const panelVariants = cva(
  cn(
    "relative min-w-0 border bg-crt-surface/70 font-crt",
    "before:pointer-events-none before:absolute before:-left-px before:-top-px before:size-2.5 before:border-l-2 before:border-t-2 before:border-current",
    "after:pointer-events-none after:absolute after:-bottom-px after:-right-px after:size-2.5 after:border-b-2 after:border-r-2 after:border-current",
  ),
  {
    variants: {
      tone: {
        default: "border-crt-dim text-crt-primary",
        warning: "border-crt-warning/60 text-crt-warning [--rf-glow-color:var(--rf-warning)]",
        critical: "border-crt-critical/60 text-crt-critical [--rf-glow-color:var(--rf-critical)]",
      },
    },
    defaultVariants: { tone: "default" },
  },
);

export interface PanelProps extends HTMLAttributes<HTMLElement>, VariantProps<typeof panelVariants> {}

export const Panel = forwardRef<HTMLElement, PanelProps>(function Panel({ className, tone, ...props }, ref) {
  return <section ref={ref} className={cn(panelVariants({ tone }), className)} {...props} />;
});

export interface PanelHeaderProps extends HTMLAttributes<HTMLElement> {
  /** Short framed identifier rendered as an inverted chip, e.g. `SYS-01`. */
  tag?: ReactNode;
  /** Content aligned to the right edge of the header (badges, actions). */
  actions?: ReactNode;
}

export function PanelHeader({ className, tag, actions, children, ...props }: PanelHeaderProps) {
  return (
    <header
      className={cn("flex min-h-10 items-center gap-3 border-b border-inherit px-4 py-2", className)}
      {...props}
    >
      {tag !== undefined && (
        <span className="shrink-0 bg-current px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest">
          <span className="text-crt-background">{tag}</span>
        </span>
      )}
      <div className="min-w-0 flex-1">{children}</div>
      {actions !== undefined && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}

export function PanelTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn("truncate text-xs font-semibold uppercase tracking-widest glow-text", className)} {...props} />
  );
}

export function PanelDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-[11px] uppercase tracking-wider opacity-70", className)} {...props} />;
}

export function PanelContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4", className)} {...props} />;
}

export function PanelFooter({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <footer
      className={cn("flex items-center gap-2 border-t border-inherit px-4 py-2 text-[11px] uppercase tracking-widest", className)}
      {...props}
    />
  );
}

export {
  Panel as Card,
  PanelContent as CardContent,
  PanelDescription as CardDescription,
  PanelFooter as CardFooter,
  PanelHeader as CardHeader,
  PanelTitle as CardTitle,
};
export type { PanelHeaderProps as CardHeaderProps, PanelProps as CardProps };
