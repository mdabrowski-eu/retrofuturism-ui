import { StatusList, StatusRow } from "@michal.dabrowski/retrofuturism-ui";

export default function StatusRowExample() {
  return (
    <StatusList className="max-w-sm">
      <StatusRow label="Life support" value="Nominal" />
      <StatusRow label="Comms array" value="Degraded" tone="warning" />
      <StatusRow label="Cryo bay 3" value="Fault" tone="critical" />
      <StatusRow label="Docking clamps" value="Standby" tone="muted" />
    </StatusList>
  );
}
