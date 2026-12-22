import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import { cn } from "../lib/class-names";
import { formatHex, splitIntoRows, toPrintableCharacter, type HexDumpRow } from "../lib/hex-format";

export interface HexDumpProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  data: ArrayLike<number>;
  bytesPerRow?: number;
  startAddress?: number;
  addressDigits?: number;
  /** Briefly inverts bytes whose value changed since the previous render. */
  highlightChanges?: boolean;
  /** Accessible caption for the table. */
  label?: string;
}

function usePreviousData(data: ArrayLike<number>) {
  const previousDataRef = useRef<ArrayLike<number> | null>(null);
  useEffect(() => {
    previousDataRef.current = Array.from(data);
  });
  return previousDataRef.current;
}

interface ByteCellProps {
  text: string;
  isChanged: boolean;
  className?: string;
}

/** Cells are keyed by value, so a changed byte remounts; deciding at mount keeps later renders from cutting the flash short. */
function ByteCell({ text, isChanged, className }: ByteCellProps) {
  const [flashesOnMount] = useState(isChanged);
  return <span className={cn(className, flashesOnMount && "motion-safe:animate-crt-byte-flash")}>{text}</span>;
}

interface HexRowProps {
  row: HexDumpRow;
  data: ArrayLike<number>;
  bytesPerRow: number;
  addressDigits: number;
  isByteChanged: (offset: number) => boolean;
}

function HexRow({ row, data, bytesPerRow, addressDigits, isByteChanged }: HexRowProps) {
  const halfRow = bytesPerRow / 2;
  return (
    <tr className="hover:bg-crt-primary/10">
      <th scope="row" className="pr-4 text-left font-normal text-crt-primary-muted">
        {formatHex(row.address, addressDigits)}
      </th>
      <td className="whitespace-pre pr-4">
        {row.byteOffsets.map((offset, columnIndex) => (
          <span key={`${offset}:${data[offset]}`} className={cn(columnIndex === halfRow && "ml-[1ch]")}>
            <ByteCell text={formatHex(data[offset] ?? 0, 2)} isChanged={isByteChanged(offset)} className="px-[0.15em]" />
          </span>
        ))}
      </td>
      <td className="whitespace-pre text-crt-primary-muted">
        {row.byteOffsets.map((offset) => (
          <ByteCell key={`${offset}:${data[offset]}`} text={toPrintableCharacter(data[offset] ?? 0)} isChanged={isByteChanged(offset)} />
        ))}
      </td>
    </tr>
  );
}

function ColumnHeader({ bytesPerRow }: { bytesPerRow: number }) {
  return (
    <thead className="uppercase text-crt-dim">
      <tr>
        <th scope="col" className="pr-4 text-left font-normal">
          Offset
        </th>
        <th scope="col" className="whitespace-pre pr-4 text-left font-normal">
          {Array.from({ length: bytesPerRow }, (_, columnIndex) => (
            <span key={columnIndex} className={cn("px-[0.15em]", columnIndex === bytesPerRow / 2 && "ml-[1ch]")}>
              {formatHex(columnIndex, 2)}
            </span>
          ))}
        </th>
        <th scope="col" className="text-left font-normal">
          ASCII
        </th>
      </tr>
    </thead>
  );
}

/** Classic offset / hex / ASCII memory view. Changed bytes flash so live data is easy to follow. */
export function HexDump({
  data,
  bytesPerRow = 16,
  startAddress = 0,
  addressDigits = 8,
  highlightChanges = true,
  label = "Memory dump",
  className,
  ...props
}: HexDumpProps) {
  const previousData = usePreviousData(data);
  const isByteChanged = (offset: number) =>
    highlightChanges && previousData !== null && previousData[offset] !== data[offset];

  return (
    <div className={cn("scrollbar-crt overflow-auto font-crt text-xs tabular-nums text-crt-primary", className)} {...props}>
      <table className="border-separate border-spacing-y-0.5">
        <caption className="sr-only">{label}</caption>
        <ColumnHeader bytesPerRow={bytesPerRow} />
        <tbody>
          {splitIntoRows(data.length, bytesPerRow, startAddress).map((row) => (
            <HexRow key={row.address} row={row} data={data} bytesPerRow={bytesPerRow} addressDigits={addressDigits} isByteChanged={isByteChanged} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
