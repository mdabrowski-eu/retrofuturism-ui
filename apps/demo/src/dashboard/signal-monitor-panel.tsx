import {
  Badge,
  Oscilloscope,
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  resolveThresholdTone,
  StripChart,
  type BadgeProps,
  type OscilloscopeWaveformName,
  type SignalTone,
} from "@michal.dabrowski/retrofuturism-ui";
import type { HTMLAttributes } from "react";
import type { TelemetryReading } from "../hooks/use-telemetry-feed";

interface LinkQualityPresentation {
  caption: string;
  badgeVariant: BadgeProps["variant"];
  waveform: OscilloscopeWaveformName;
  noise: number;
  traceTone: SignalTone;
}

function presentLinkQuality(antennaTone: SignalTone): LinkQualityPresentation {
  switch (antennaTone) {
    case "nominal":
    case "muted":
      return { caption: "Locked", badgeVariant: "outline", waveform: "heartbeat", noise: 0.04, traceTone: "nominal" };
    case "warning":
      return { caption: "Degraded", badgeVariant: "warning", waveform: "heartbeat", noise: 0.35, traceTone: "warning" };
    case "critical":
      return { caption: "Carrier lost", badgeVariant: "critical", waveform: "noise", noise: 0, traceTone: "critical" };
    default: {
      const unhandledTone: never = antennaTone;
      throw new Error(`Unhandled antenna tone: ${String(unhandledTone)}`);
    }
  }
}

interface SignalMonitorPanelProps extends HTMLAttributes<HTMLElement> {
  antennaGain: TelemetryReading | undefined;
  hullStress: TelemetryReading | undefined;
}

export function SignalMonitorPanel({ antennaGain, hullStress, ...props }: SignalMonitorPanelProps) {
  const antennaTone = antennaGain ? resolveThresholdTone(antennaGain.value, antennaGain.channel.thresholds) : "muted";
  const linkQuality = presentLinkQuality(antennaTone);

  return (
    <Panel {...props}>
      <PanelHeader tag="SIG-09" actions={<Badge variant={linkQuality.badgeVariant}>{linkQuality.caption}</Badge>}>
        <PanelTitle>Signal monitor</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex flex-col gap-4">
        <Oscilloscope
          label={`Crew bio-telemetry, link ${linkQuality.caption.toLowerCase()}`}
          waveform={linkQuality.waveform}
          noise={linkQuality.noise}
          tone={linkQuality.traceTone}
          className="h-32"
        />
        {hullStress && (
          <StripChart
            label="Hull stress"
            values={hullStress.history}
            min={100}
            max={300}
            capacity={48}
            {...hullStress.channel.thresholds}
            formatValue={(megapascal) => `${megapascal.toFixed(1)} MPa`}
          />
        )}
      </PanelContent>
    </Panel>
  );
}
