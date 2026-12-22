import { resolveThresholdTone } from "@michal.dabrowski/retrofuturism-ui";
import type { TelemetryReading } from "../hooks/use-telemetry-feed";

const FRAME_HEADER = [0x4b, 0x53, 0x37, 0x46];
const FRAME_LENGTH_BYTES = 48;
const VALUE_SCALE = 10;
const SIGNED_VALUE_OFFSET = 0x8000;

function encodeSignedWord(value: number): number[] {
  const encoded = Math.min(0xffff, Math.max(0, Math.round(value * VALUE_SCALE) + SIGNED_VALUE_OFFSET));
  return [encoded >> 8, encoded & 0xff];
}

function encodeAlarmBitmask(readings: readonly TelemetryReading[]): number {
  return readings.reduce((bitmask, { value, channel }, channelIndex) => {
    const isAlarming = resolveThresholdTone(value, channel.thresholds) !== "nominal";
    return isAlarming ? bitmask | (1 << channelIndex % 8) : bitmask;
  }, 0);
}

/**
 * Layout: 4-byte "KS7F" header, 16-bit big-endian values then deltas (both x10, offset 0x8000),
 * alarm bitmask, zero padding, XOR checksum in the last byte.
 */
export function encodeTelemetryFrame(readings: readonly TelemetryReading[]): Uint8Array {
  const frame = new Uint8Array(FRAME_LENGTH_BYTES);
  const body = [
    ...FRAME_HEADER,
    ...readings.flatMap(({ value }) => encodeSignedWord(value)),
    ...readings.flatMap(({ delta }) => encodeSignedWord(delta)),
    encodeAlarmBitmask(readings),
  ];
  frame.set(body.slice(0, FRAME_LENGTH_BYTES - 1));
  frame[FRAME_LENGTH_BYTES - 1] = frame.subarray(0, FRAME_LENGTH_BYTES - 1).reduce((checksum, byte) => checksum ^ byte, 0);
  return frame;
}
