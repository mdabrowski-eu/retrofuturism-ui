import {
  forwardRef,
  type HTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from "react";
import { cn } from "../lib/class-names";

export const Table = forwardRef<HTMLTableElement, HTMLAttributes<HTMLTableElement>>(function Table(
  { className, ...props },
  ref,
) {
  return (
    <div className="scrollbar-crt relative w-full overflow-x-auto">
      <table
        ref={ref}
        className={cn("w-full caption-bottom border-collapse font-crt text-xs tabular-nums", className)}
        {...props}
      />
    </div>
  );
});

export const TableHeader = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  function TableHeader({ className, ...props }, ref) {
    return <thead ref={ref} className={cn("border-b border-crt-primary-muted", className)} {...props} />;
  },
);

export const TableBody = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  function TableBody({ className, ...props }, ref) {
    return <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
  },
);

export const TableFooter = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  function TableFooter({ className, ...props }, ref) {
    return (
      <tfoot
        ref={ref}
        className={cn("border-t border-crt-primary-muted bg-crt-primary/5 font-semibold", className)}
        {...props}
      />
    );
  },
);

export const TableRow = forwardRef<HTMLTableRowElement, HTMLAttributes<HTMLTableRowElement>>(function TableRow(
  { className, ...props },
  ref,
) {
  return (
    <tr
      ref={ref}
      className={cn(
        "border-b border-crt-dim/70 transition-colors duration-75 hover:bg-crt-primary/5",
        "data-[state=selected]:bg-crt-primary data-[state=selected]:text-crt-background",
        className,
      )}
      {...props}
    />
  );
});

interface NumericCellProps {
  /** Right-aligns the cell for numeric readouts. */
  numeric?: boolean;
}

export type TableHeadProps = ThHTMLAttributes<HTMLTableCellElement> & NumericCellProps;

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  { className, numeric = false, ...props },
  ref,
) {
  return (
    <th
      ref={ref}
      className={cn(
        "h-8 whitespace-nowrap px-3 text-left align-middle text-[10px] font-semibold uppercase tracking-widest text-crt-primary-muted",
        numeric && "text-right",
        className,
      )}
      {...props}
    />
  );
});

export type TableCellProps = TdHTMLAttributes<HTMLTableCellElement> & NumericCellProps;

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { className, numeric = false, ...props },
  ref,
) {
  return (
    <td
      ref={ref}
      className={cn("whitespace-nowrap px-3 py-1.5 align-middle", numeric && "text-right", className)}
      {...props}
    />
  );
});

export const TableCaption = forwardRef<HTMLTableCaptionElement, HTMLAttributes<HTMLTableCaptionElement>>(
  function TableCaption({ className, ...props }, ref) {
    return (
      <caption
        ref={ref}
        className={cn("mt-3 text-left text-[10px] uppercase tracking-widest text-crt-primary-muted", className)}
        {...props}
      />
    );
  },
);
