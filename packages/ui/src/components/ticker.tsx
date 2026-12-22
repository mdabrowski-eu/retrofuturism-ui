import { Fragment, useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { useElementSize } from "../hooks/use-element-size";
import { cn } from "../lib/class-names";

export interface TickerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  items: readonly ReactNode[];
  separator?: ReactNode;
  pixelsPerSecond?: number;
  pauseOnHover?: boolean;
  /** Accessible name for the marquee region. */
  label?: string;
}

function TickerSequence({ items, separator, minimumWidth, isDuplicate }: {
  items: readonly ReactNode[];
  separator: ReactNode;
  minimumWidth: number;
  isDuplicate: boolean;
}) {
  return (
    <ul
      aria-hidden={isDuplicate || undefined}
      style={{ minWidth: minimumWidth }}
      className={cn("flex shrink-0 items-center", isDuplicate && "motion-reduce:hidden")}
    >
      {items.map((item, itemIndex) => (
        <Fragment key={itemIndex}>
          <li className="whitespace-nowrap px-3">{item}</li>
          <li aria-hidden="true" className="text-crt-primary-muted">{separator}</li>
        </Fragment>
      ))}
    </ul>
  );
}

/** A news-wire crawl. Scrolls at a constant speed whatever the content length; static and scrollable under reduced motion. */
export function Ticker({
  items,
  separator = "◆",
  pixelsPerSecond = 60,
  pauseOnHover = true,
  label = "News ticker",
  className,
  style,
  ...props
}: TickerProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const viewportWidth = useElementSize(viewportRef).width;
  const sequenceWidth = useElementSize(sequenceRef).width;
  const durationSeconds = sequenceWidth > 0 ? sequenceWidth / pixelsPerSecond : 0;
  const tickerStyle = { ...style, "--rf-ticker-duration": `${durationSeconds}s` } as CSSProperties;

  return (
    <div
      ref={viewportRef}
      role="marquee"
      aria-label={label}
      style={tickerStyle}
      className={cn(
        "overflow-hidden border-y border-crt-dim bg-crt-surface py-1.5 font-crt text-xs uppercase tracking-widest text-crt-primary",
        "motion-reduce:overflow-x-auto motion-reduce:scrollbar-crt",
        pauseOnHover && "rf-ticker-pausable",
        className,
      )}
      {...props}
    >
      <div className={cn("flex w-max", durationSeconds > 0 && "rf-ticker-track")}>
        <div ref={sequenceRef} className="flex shrink-0">
          <TickerSequence items={items} separator={separator} minimumWidth={viewportWidth} isDuplicate={false} />
        </div>
        <TickerSequence items={items} separator={separator} minimumWidth={viewportWidth} isDuplicate />
      </div>
    </div>
  );
}
