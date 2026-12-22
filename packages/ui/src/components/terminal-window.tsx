import { useId, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { useDraggableOffset } from "../hooks/use-draggable-offset";
import { cn, focusRingClassName } from "../lib/class-names";
import { noticeToneClassNames, type NoticeTone } from "../lib/signal-tone";

export type TerminalWindowBorder = "double" | "single";

export interface TerminalWindowProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  border?: TerminalWindowBorder;
  tone?: NoticeTone;
  /** Rendered at the right end of the title bar. */
  actions?: ReactNode;
  footer?: ReactNode;
  /** Shows a `[■]` close control in the title bar. */
  onClose?: () => void;
  /** Lets the title bar move the window by pointer drag; a grip control moves it with arrow keys. */
  draggable?: boolean;
}

const borderClassNames: Record<TerminalWindowBorder, string> = {
  double: "border-4 border-double",
  single: "border",
};

const titleBarControlClassName = cn("cursor-pointer bg-crt-background px-1 hover:bg-current/20", focusRingClassName);

function CloseControl({ onClose }: { onClose: () => void }) {
  return (
    <button type="button" onClick={onClose} aria-label="Close window" className={titleBarControlClassName}>
      [<span className="text-crt-primary">■</span>]
    </button>
  );
}

function MoveGrip({ onKeyDown }: { onKeyDown: (event: KeyboardEvent<HTMLElement>) => void }) {
  return (
    <button
      type="button"
      onKeyDown={onKeyDown}
      aria-label="Move window with arrow keys"
      className={cn(titleBarControlClassName, "cursor-move")}
    >
      [<span className="text-crt-primary">↕</span>]
    </button>
  );
}

function TitleText({ id, title }: { id: string; title: ReactNode }) {
  return (
    <h2 id={id} className="mx-auto truncate bg-crt-background px-1 text-xs uppercase tracking-widest glow-text">
      <span aria-hidden="true">╡ </span>
      {title}
      <span aria-hidden="true"> ╞</span>
    </h2>
  );
}

/** A Turbo Vision-style text-mode window: title set into the frame, hard drop shadow, optional dragging. */
export function TerminalWindow({
  title,
  border = "double",
  tone = "info",
  actions,
  footer,
  onClose,
  draggable = false,
  className,
  style,
  children,
  ...props
}: TerminalWindowProps) {
  const titleId = useId();
  const { offset, dragHandleProps, nudgeKeyHandler } = useDraggableOffset();

  return (
    <section
      aria-labelledby={titleId}
      style={{ ...style, translate: `${offset.x}px ${offset.y}px` }}
      className={cn(
        "relative flex flex-col bg-crt-background font-crt shadow-[10px_10px_0_0_rgb(0_0_0/0.65)]",
        borderClassNames[border],
        noticeToneClassNames[tone],
        className,
      )}
      {...props}
    >
      <div
        {...(draggable ? dragHandleProps : undefined)}
        className={cn("-mt-3 flex items-center gap-2 px-2", draggable && "cursor-move touch-none select-none")}
      >
        {onClose && <CloseControl onClose={onClose} />}
        <TitleText id={titleId} title={title} />
        {draggable && <MoveGrip onKeyDown={nudgeKeyHandler} />}
        {actions && <div className="flex items-center gap-1 bg-crt-background px-1">{actions}</div>}
      </div>
      <div className="flex-1 p-3 text-sm text-crt-primary">{children}</div>
      {footer && <div className="border-t border-current/40 px-3 py-1.5 text-[11px] uppercase tracking-widest">{footer}</div>}
    </section>
  );
}
