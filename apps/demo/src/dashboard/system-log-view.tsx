import { Button, CRTFrame, Label, Switch, TerminalLog } from "@retrofuturism/ui";
import { useId, useState } from "react";
import { useAmbientLogFeed } from "../hooks/use-ambient-log-feed";
import type { SystemLog } from "../hooks/use-system-log";

export function SystemLogView({ systemLog }: { systemLog: SystemLog }) {
  const [isLiveFeedEnabled, setIsLiveFeedEnabled] = useState(true);
  const liveFeedSwitchId = useId();
  useAmbientLogFeed(systemLog.appendLogEntry, isLiveFeedEnabled);

  return (
    <div className="flex flex-col gap-3">
      <CRTFrame label="Oracle/9 // Terminal 04">
        <TerminalLog entries={systemLog.entries} className="h-80 border-0 bg-transparent" aria-label="System log" />
      </CRTFrame>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Switch id={liveFeedSwitchId} checked={isLiveFeedEnabled} onCheckedChange={setIsLiveFeedEnabled} />
          <Label htmlFor={liveFeedSwitchId}>Live feed</Label>
        </div>
        <Button variant="ghost" size="sm" onClick={systemLog.clearLog}>
          Clear buffer
        </Button>
      </div>
    </div>
  );
}
