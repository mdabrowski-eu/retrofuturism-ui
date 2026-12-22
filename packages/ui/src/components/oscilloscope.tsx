import { useCallback, type HTMLAttributes } from "react";
import { useCanvasRenderer, type CanvasFrame } from "../hooks/use-canvas-renderer";
import { cn } from "../lib/class-names";
import { clamp } from "../lib/range";
import { signalToneTextClassNames, type SignalTone } from "../lib/signal-tone";
import { resolveWaveform, type OscilloscopeWaveformName, type WaveformFunction } from "../lib/waveforms";
import { Graticule } from "./graticule";

export interface OscilloscopeProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  waveform?: OscilloscopeWaveformName | WaveformFunction;
  /** Number of wave cycles visible across the screen. */
  cycles?: number;
  /** Horizontal drift of the trace, in cycles per second. */
  cyclesPerSecond?: number;
  /** Peak height as a fraction of half the screen height. */
  amplitude?: number;
  /** Random jitter added to every sample, as a fraction of the amplitude. */
  noise?: number;
  /** How much of the previous frame survives (0 = none, 0.95 = long phosphor afterglow). */
  persistence?: number;
  tone?: SignalTone;
  showGraticule?: boolean;
  /** Accessible description of what the trace represents. */
  label: string;
}

interface TraceSettings {
  waveform: WaveformFunction;
  cycles: number;
  cyclesPerSecond: number;
  amplitude: number;
  noise: number;
  persistence: number;
}

const SAMPLE_SPACING_PIXELS = 2;

function fadePreviousFrame({ context, width, height }: CanvasFrame, persistence: number) {
  context.save();
  context.globalCompositeOperation = "destination-out";
  context.fillStyle = `rgba(0, 0, 0, ${1 - clamp(persistence, 0, 0.98)})`;
  context.fillRect(0, 0, width, height);
  context.restore();
}

function sampleTrace(frame: CanvasFrame, settings: TraceSettings, x: number): number {
  const phase = (x / frame.width) * settings.cycles - frame.elapsedSeconds * settings.cyclesPerSecond;
  const jitter = (Math.random() * 2 - 1) * settings.noise;
  const sample = clamp(settings.waveform(phase, frame.elapsedSeconds) + jitter, -1, 1);
  return frame.height / 2 - sample * settings.amplitude * (frame.height / 2 - 2);
}

function drawTrace(frame: CanvasFrame, settings: TraceSettings) {
  const { context, width, color, isGlowEnabled } = frame;
  fadePreviousFrame(frame, settings.persistence);
  context.save();
  context.strokeStyle = color;
  context.lineWidth = 1.5;
  context.shadowColor = color;
  context.shadowBlur = isGlowEnabled ? 8 : 0;
  context.beginPath();
  for (let x = 0; x <= width; x += SAMPLE_SPACING_PIXELS) {
    const y = sampleTrace(frame, settings, x);
    if (x === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.stroke();
  context.restore();
}

/** A live phosphor trace with afterglow, drawn on canvas on GSAP's ticker. */
export function Oscilloscope({
  waveform = "sine",
  cycles = 3,
  cyclesPerSecond = 0.6,
  amplitude = 0.75,
  noise = 0.03,
  persistence = 0.75,
  tone = "nominal",
  showGraticule = true,
  label,
  className,
  ...props
}: OscilloscopeProps) {
  const draw = useCallback(
    (frame: CanvasFrame) =>
      drawTrace(frame, { waveform: resolveWaveform(waveform), cycles, cyclesPerSecond, amplitude, noise, persistence }),
    [waveform, cycles, cyclesPerSecond, amplitude, noise, persistence],
  );
  const canvasRef = useCanvasRenderer(draw);

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative h-40 min-w-0 overflow-hidden border border-crt-dim bg-crt-background",
        signalToneTextClassNames[tone],
        className,
      )}
      {...props}
    >
      {showGraticule && <Graticule columns={10} rows={8} />}
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
    </div>
  );
}
