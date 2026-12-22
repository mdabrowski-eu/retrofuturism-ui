import {
  Panel,
  PanelContent,
  PanelDescription,
  PanelHeader,
  PanelTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@michal.dabrowski/retrofuturism-ui";
import type { HTMLAttributes } from "react";
import type { SystemLog } from "../hooks/use-system-log";
import type { TelemetryReading } from "../hooks/use-telemetry-feed";
import { CommandForm } from "./command-form";
import { CommsChannel } from "./comms-channel";
import { LaunchSequenceView } from "./launch-sequence";
import { MemoryInspector } from "./memory-inspector";
import { OverrideDialog } from "./override-dialog";
import { SystemLogView } from "./system-log-view";
import { TelemetryTable } from "./telemetry-table";

/** Countdowns and relay traffic carry on while the operator looks at another tab. */
const KEEP_RUNNING_WHILE_HIDDEN = { forceMount: true, className: "data-[state=inactive]:hidden" } as const;

interface PrimaryConsoleProps extends HTMLAttributes<HTMLElement> {
  systemLog: SystemLog;
  readings: readonly TelemetryReading[];
}

export function PrimaryConsole({ systemLog, readings, ...props }: PrimaryConsoleProps) {
  const { appendLogEntry } = systemLog;
  return (
    <Panel {...props}>
      <PanelHeader tag="CTL-04" actions={<OverrideDialog appendLogEntry={appendLogEntry} />}>
        <PanelTitle>Primary console</PanelTitle>
        <PanelDescription>Operator: R. Hale // Clearance level 4</PanelDescription>
      </PanelHeader>
      <PanelContent>
        <Tabs defaultValue="telemetry">
          <ConsoleTabList />
          <TabsContent value="telemetry">
            <TelemetryTable readings={readings} appendLogEntry={appendLogEntry} />
          </TabsContent>
          <TabsContent value="command">
            <CommandForm appendLogEntry={appendLogEntry} />
          </TabsContent>
          <TabsContent value="launch" {...KEEP_RUNNING_WHILE_HIDDEN}>
            <LaunchSequenceView appendLogEntry={appendLogEntry} />
          </TabsContent>
          <TabsContent value="comms" {...KEEP_RUNNING_WHILE_HIDDEN}>
            <CommsChannel appendLogEntry={appendLogEntry} />
          </TabsContent>
          <TabsContent value="memory">
            <MemoryInspector readings={readings} />
          </TabsContent>
          <TabsContent value="log">
            <SystemLogView systemLog={systemLog} />
          </TabsContent>
        </Tabs>
      </PanelContent>
    </Panel>
  );
}

function ConsoleTabList() {
  return (
    <TabsList aria-label="Console views" className="flex w-full flex-wrap sm:inline-flex sm:w-auto">
      <TabsTrigger value="telemetry">Telemetry</TabsTrigger>
      <TabsTrigger value="command">Command</TabsTrigger>
      <TabsTrigger value="launch">Launch</TabsTrigger>
      <TabsTrigger value="comms">Comms</TabsTrigger>
      <TabsTrigger value="memory">Memory</TabsTrigger>
      <TabsTrigger value="log">System log</TabsTrigger>
    </TabsList>
  );
}
