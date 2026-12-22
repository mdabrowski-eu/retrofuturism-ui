import { wrapToUnitInterval } from "./range";

/** Returns a sample in `[-1, 1]` for a phase measured in cycles. */
export type WaveformFunction = (phaseInCycles: number, elapsedSeconds: number) => number;

export const OSCILLOSCOPE_WAVEFORMS = {
  sine: (phase) => Math.sin(phase * 2 * Math.PI),
  square: (phase) => (wrapToUnitInterval(phase) < 0.5 ? 1 : -1),
  triangle: (phase) => 1 - 4 * Math.abs(wrapToUnitInterval(phase) - 0.5),
  sawtooth: (phase) => 2 * wrapToUnitInterval(phase) - 1,
  heartbeat: (phase) => {
    const position = wrapToUnitInterval(phase);
    if (position < 0.08) return Math.sin((position / 0.08) * Math.PI) * 0.25;
    if (position < 0.14) return -0.3;
    if (position < 0.2) return 1;
    if (position < 0.26) return -0.5;
    return 0;
  },
  noise: () => Math.random() * 2 - 1,
} satisfies Record<string, WaveformFunction>;

export type OscilloscopeWaveformName = keyof typeof OSCILLOSCOPE_WAVEFORMS;

export function resolveWaveform(waveform: OscilloscopeWaveformName | WaveformFunction): WaveformFunction {
  return typeof waveform === "function" ? waveform : OSCILLOSCOPE_WAVEFORMS[waveform];
}
