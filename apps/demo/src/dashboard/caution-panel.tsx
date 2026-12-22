import {
  AnnunciatorPanel,
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  resolveThresholdTone,
  type Annunciator,
  type AnnunciatorState,
  type LogLevel,
  type SignalTone,
} from "@michal.dabrowski/retrofuturism-ui";
import type { HTMLAttributes, ReactNode } from "react";
import { CHANNEL_CODES } from "../data/telemetry-channel-codes";
import type { TelemetryReading } from "../hooks/use-telemetry-feed";

const LAMP_LABELS_BY_CHANNEL: Readonly<Record<string, string>> = {
  [CHANNEL_CODES.reactorCoreTemperature]: "REACTOR",
  [CHANNEL_CODES.coolantFlow]: "COOLANT",
  [CHANNEL_CODES.mainBusVoltage]: "MAIN BUS",
  [CHANNEL_CODES.hullStress]: "HULL",
  [CHANNEL_CODES.antennaGain]: "ANTENNA",
  [CHANNEL_CODES.cryoBayTemperature]: "CRYO 3",
  [CHANNEL_CODES.gyroDrift]: "GYRO",
};

const LAMP_STATES_BY_TONE: Record<SignalTone, AnnunciatorState> = {
  nominal: "nominal",
  warning: "warning",
  critical: "critical",
  muted: "off",
};

const FIXED_LAMPS: Annunciator[] = [
  { id: "autopilot", label: "AUTOPILOT", state: "nominal" },
  { id: "docking", label: "DOCK", state: "off" },
];

function toAnnunciators(readings: readonly TelemetryReading[]): Annunciator[] {
  const telemetryLamps = readings
    .filter(({ channel }) => LAMP_LABELS_BY_CHANNEL[channel.code] !== undefined)
    .map(({ channel, value }) => ({
      id: channel.code,
      label: LAMP_LABELS_BY_CHANNEL[channel.code] ?? channel.code,
      state: LAMP_STATES_BY_TONE[resolveThresholdTone(value, channel.thresholds)],
    }));
  return [...telemetryLamps, ...FIXED_LAMPS];
}

interface CautionPanelProps extends HTMLAttributes<HTMLElement> {
  readings: readonly TelemetryReading[];
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
}

export function CautionPanel({ readings, appendLogEntry, ...props }: CautionPanelProps) {
  const logAcknowledgement = (acknowledgedIds: string[]) =>
    appendLogEntry("info", `Master caution acknowledged: ${acknowledgedIds.map((id) => LAMP_LABELS_BY_CHANNEL[id] ?? id).join(", ")}`);

  return (
    <Panel {...props}>
      <PanelHeader tag="CWS-07">
        <PanelTitle>Caution &amp; warning</PanelTitle>
      </PanelHeader>
      <PanelContent>
        <AnnunciatorPanel
          label="Caution and warning lamps"
          annunciators={toAnnunciators(readings)}
          columns={3}
          onAcknowledge={logAcknowledgement}
        />
      </PanelContent>
    </Panel>
  );
}
