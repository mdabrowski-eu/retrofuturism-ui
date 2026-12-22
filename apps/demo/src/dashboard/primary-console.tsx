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
} from "@retrofuturism/ui";
import type { HTMLAttributes } from "react";
import type { SystemLog } from "../hooks/use-system-log";
import { CommandForm } from "./command-form";
import { OverrideDialog } from "./override-dialog";
import { SystemLogView } from "./system-log-view";
import { TelemetryTable } from "./telemetry-table";

interface PrimaryConsoleProps extends HTMLAttributes<HTMLElement> {
  systemLog: SystemLog;
}

export function PrimaryConsole({ systemLog, ...props }: PrimaryConsoleProps) {
  return (
    <Panel {...props}>
      <PanelHeader tag="CTL-04" actions={<OverrideDialog appendLogEntry={systemLog.appendLogEntry} />}>
        <PanelTitle>Primary console</PanelTitle>
        <PanelDescription>Operator: R. Hale // Clearance level 4</PanelDescription>
      </PanelHeader>
      <PanelContent>
        <Tabs defaultValue="telemetry">
          <TabsList aria-label="Console views" className="flex w-full flex-wrap sm:inline-flex sm:w-auto">
            <TabsTrigger value="telemetry">Telemetry</TabsTrigger>
            <TabsTrigger value="command">Command</TabsTrigger>
            <TabsTrigger value="log">System log</TabsTrigger>
          </TabsList>
          <TabsContent value="telemetry">
            <TelemetryTable />
          </TabsContent>
          <TabsContent value="command">
            <CommandForm appendLogEntry={systemLog.appendLogEntry} />
          </TabsContent>
          <TabsContent value="log">
            <SystemLogView systemLog={systemLog} />
          </TabsContent>
        </Tabs>
      </PanelContent>
    </Panel>
  );
}
