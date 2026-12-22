import { Badge, BootSequence, useDegauss } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";
import { BOOT_LINES } from "../data/log-messages";
import { CHANNEL_CODES } from "../data/telemetry-channel-codes";
import { useSystemLog, type SystemLog } from "../hooks/use-system-log";
import { findReading, useTelemetryFeed, type TelemetryReading } from "../hooks/use-telemetry-feed";
import { AtmospherePanel } from "./atmosphere-panel";
import { CautionPanel } from "./caution-panel";
import { DashboardCommandPalette } from "./dashboard-command-palette";
import { DashboardMenubar, type DashboardActions } from "./dashboard-menubar";
import { DockingBoardPanel } from "./docking-board-panel";
import { FaultAlertsPanel } from "./fault-alerts-panel";
import { MissionNewsTicker } from "./mission-news-ticker";
import { PrimaryConsole } from "./primary-console";
import { ProximityRadarPanel } from "./proximity-radar-panel";
import { ReactorPanel } from "./reactor-panel";
import { SignalMonitorPanel } from "./signal-monitor-panel";
import { SystemStatusPanel } from "./system-status-panel";
import { TopBar } from "./top-bar";

function useDashboardActions(systemLog: SystemLog, openCommandPalette: () => void): DashboardActions {
  const { degauss } = useDegauss();
  return {
    openCommandPalette,
    degauss: () => {
      degauss();
      systemLog.appendLogEntry("info", "Monitor degaussed");
    },
    clearLog: systemLog.clearLog,
  };
}

export function MissionControlDashboard() {
  const systemLog = useSystemLog();
  const readings = useTelemetryFeed();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const actions = useDashboardActions(systemLog, () => setIsCommandPaletteOpen(true));

  return (
    <BootSequence bootLines={BOOT_LINES} className="min-h-dvh">
      <div className="mx-auto flex max-w-[1480px] flex-col gap-4 p-4 lg:p-6">
        <TopBar data-boot-item="" title="MISSION CONTROL // SYSTEM DASHBOARD" activePage="dashboard" titleDelaySeconds={1.4} />
        <div data-boot-item="" className="flex flex-col gap-2 md:flex-row md:items-center">
          <DashboardMenubar actions={actions} />
          <MissionNewsTicker readings={readings} className="min-w-0 flex-1" />
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(300px,360px)_1fr]">
          <DashboardSidebar systemLog={systemLog} readings={readings} />
          <main className="flex min-w-0 flex-col gap-4">
            <InstrumentDeck readings={readings} />
            <PrimaryConsole data-boot-item="" systemLog={systemLog} readings={readings} />
          </main>
        </div>
        <DashboardFooter />
      </div>
      <DashboardCommandPalette
        open={isCommandPaletteOpen}
        onOpenChange={setIsCommandPaletteOpen}
        actions={actions}
        appendLogEntry={systemLog.appendLogEntry}
      />
    </BootSequence>
  );
}

interface DashboardSectionProps {
  systemLog: SystemLog;
  readings: readonly TelemetryReading[];
}

function DashboardSidebar({ systemLog, readings }: DashboardSectionProps) {
  return (
    <aside className="flex flex-col gap-4">
      <SystemStatusPanel data-boot-item="" />
      <CautionPanel data-boot-item="" readings={readings} appendLogEntry={systemLog.appendLogEntry} />
      <AtmospherePanel data-boot-item="" />
      <DockingBoardPanel data-boot-item="" />
      <FaultAlertsPanel data-boot-item="" appendLogEntry={systemLog.appendLogEntry} />
    </aside>
  );
}

function InstrumentDeck({ readings }: Pick<DashboardSectionProps, "readings">) {
  return (
    <section aria-label="Instrument deck" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <ProximityRadarPanel data-boot-item="" />
      <ReactorPanel data-boot-item="" coreTemperature={findReading(readings, CHANNEL_CODES.reactorCoreTemperature)} />
      <SignalMonitorPanel
        data-boot-item=""
        className="md:col-span-2 xl:col-span-1"
        antennaGain={findReading(readings, CHANNEL_CODES.antennaGain)}
        hullStress={findReading(readings, CHANNEL_CODES.hullStress)}
      />
    </section>
  );
}

function DashboardFooter() {
  return (
    <footer
      data-boot-item=""
      className="flex flex-wrap items-center justify-between gap-2 border-t border-crt-dim pt-3 text-[10px] uppercase tracking-[0.3em] text-crt-primary-muted"
    >
      <span>Helios-Kane Industrial // Oracle/9 Mainframe // Console 04</span>
      <Badge variant="muted">@michal.dabrowski/retrofuturism-ui v0.1.0</Badge>
    </footer>
  );
}
