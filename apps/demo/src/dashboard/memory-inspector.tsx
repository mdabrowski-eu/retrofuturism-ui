import { HexDump } from "@michal.dabrowski/retrofuturism-ui";
import { encodeTelemetryFrame } from "../data/telemetry-frame";
import type { TelemetryReading } from "../hooks/use-telemetry-feed";

const TELEMETRY_BUFFER_ADDRESS = 0x7f00;

export function MemoryInspector({ readings }: { readings: readonly TelemetryReading[] }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs uppercase tracking-[0.2em] text-crt-primary-muted">
        Telemetry frame buffer // header KS7F // 16-bit values, then deltas, x10 + 0x8000 // alarm mask // XOR checksum
      </p>
      <HexDump
        className="text-sm"
        label="Telemetry frame buffer"
        data={encodeTelemetryFrame(readings)}
        bytesPerRow={16}
        startAddress={TELEMETRY_BUFFER_ADDRESS}
        highlightChanges
      />
    </div>
  );
}
