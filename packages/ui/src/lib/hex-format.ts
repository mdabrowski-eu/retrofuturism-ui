export function formatHex(value: number, digits: number): string {
  return value.toString(16).toUpperCase().padStart(digits, "0");
}

const FIRST_PRINTABLE_ASCII = 0x20;
const LAST_PRINTABLE_ASCII = 0x7e;

export function toPrintableCharacter(byte: number): string {
  return byte >= FIRST_PRINTABLE_ASCII && byte <= LAST_PRINTABLE_ASCII ? String.fromCharCode(byte) : ".";
}

export interface HexDumpRow {
  address: number;
  /** Offsets into the original data of every byte in this row. */
  byteOffsets: number[];
}

export function splitIntoRows(byteCount: number, bytesPerRow: number, startAddress: number): HexDumpRow[] {
  return Array.from({ length: Math.ceil(byteCount / bytesPerRow) }, (_, rowIndex) => {
    const firstOffset = rowIndex * bytesPerRow;
    const rowLength = Math.min(bytesPerRow, byteCount - firstOffset);
    return {
      address: startAddress + firstOffset,
      byteOffsets: Array.from({ length: rowLength }, (_, columnIndex) => firstOffset + columnIndex),
    };
  });
}
