import {
  Badge,
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  StatusList,
  StatusRow,
  type SignalTone,
} from "@michal.dabrowski/retrofuturism-ui";
import type { HTMLAttributes } from "react";
import { useFluctuatingReading } from "../hooks/use-fluctuating-reading";

const STATIC_SYSTEM_STATUSES: ReadonlyArray<{ label: string; value: string; tone: SignalTone }> = [
  { label: "Life support", value: "Nominal", tone: "nominal" },
  { label: "Hull integrity", value: "100%", tone: "nominal" },
  { label: "Nav computer", value: "Online", tone: "nominal" },
  { label: "Comms array", value: "Degraded", tone: "warning" },
  { label: "Cryo bay 3", value: "Fault", tone: "critical" },
  { label: "Autopilot", value: "Engaged", tone: "nominal" },
  { label: "Docking clamps", value: "Standby", tone: "muted" },
];

export function SystemStatusPanel(props: HTMLAttributes<HTMLElement>) {
  const reactorOutputPercent = useFluctuatingReading({ baseline: 98.2, variance: 1.2, min: 90, max: 100 });

  return (
    <Panel {...props}>
      <PanelHeader tag="SYS-01" actions={<Badge variant="outline">Live</Badge>}>
        <PanelTitle>System status</PanelTitle>
      </PanelHeader>
      <PanelContent>
        <StatusList>
          <StatusRow label="Main reactor" value={`${reactorOutputPercent.toFixed(1)}%`} />
          {STATIC_SYSTEM_STATUSES.map((status) => (
            <StatusRow key={status.label} label={status.label} value={status.value} tone={status.tone} />
          ))}
        </StatusList>
      </PanelContent>
    </Panel>
  );
}
