import { Button, CRTFrame, CRTPowerScreen, Label, Switch, TerminalLog } from "@michal.dabrowski/retrofuturism-ui";
import { useId, useState } from "react";
import { useAmbientLogFeed } from "../hooks/use-ambient-log-feed";
import type { SystemLog } from "../hooks/use-system-log";

export function SystemLogView({ systemLog }: { systemLog: SystemLog }) {
  const [isLiveFeedEnabled, setIsLiveFeedEnabled] = useState(true);
  const [isMonitorPowered, setIsMonitorPowered] = useState(true);
  useAmbientLogFeed(systemLog.appendLogEntry, isLiveFeedEnabled);

  return (
    <div className="flex flex-col gap-3">
      <CRTFrame label="Oracle/9 // Terminal 04">
        <CRTPowerScreen powered={isMonitorPowered}>
          <TerminalLog entries={systemLog.entries} className="h-80 border-0 bg-transparent" aria-label="System log" />
        </CRTPowerScreen>
      </CRTFrame>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-5">
          <LabelledSwitch label="Live feed" checked={isLiveFeedEnabled} onCheckedChange={setIsLiveFeedEnabled} />
          <LabelledSwitch label="Monitor power" checked={isMonitorPowered} onCheckedChange={setIsMonitorPowered} />
        </div>
        <Button variant="ghost" size="sm" onClick={systemLog.clearLog}>
          Clear buffer
        </Button>
      </div>
    </div>
  );
}

interface LabelledSwitchProps {
  label: string;
  checked: boolean;
  onCheckedChange: (isChecked: boolean) => void;
}

function LabelledSwitch({ label, checked, onCheckedChange }: LabelledSwitchProps) {
  const switchId = useId();
  return (
    <div className="flex items-center gap-3">
      <Switch id={switchId} checked={checked} onCheckedChange={onCheckedChange} />
      <Label htmlFor={switchId}>{label}</Label>
    </div>
  );
}
