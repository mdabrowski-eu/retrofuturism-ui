import { Badge, BootSequence } from "@retrofuturism/ui";
import { BOOT_LINES } from "../data/log-messages";
import { useSystemLog } from "../hooks/use-system-log";
import { AtmospherePanel } from "./atmosphere-panel";
import { FaultAlertsPanel } from "./fault-alerts-panel";
import { PrimaryConsole } from "./primary-console";
import { SystemStatusPanel } from "./system-status-panel";
import { TopBar } from "./top-bar";

export function MissionControlDashboard() {
  const systemLog = useSystemLog();

  return (
    <BootSequence bootLines={BOOT_LINES} className="min-h-dvh">
      <div className="mx-auto flex max-w-[1480px] flex-col gap-4 p-4 lg:p-6">
        <TopBar
          data-boot-item=""
          title="MISSION CONTROL // SYSTEM DASHBOARD"
          activePage="dashboard"
          titleDelaySeconds={1.4}
        />
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(300px,360px)_1fr]">
          <aside className="flex flex-col gap-4">
            <SystemStatusPanel data-boot-item="" />
            <AtmospherePanel data-boot-item="" />
            <FaultAlertsPanel data-boot-item="" appendLogEntry={systemLog.appendLogEntry} />
          </aside>
          <PrimaryConsole data-boot-item="" systemLog={systemLog} />
        </div>
        <DashboardFooter />
      </div>
    </BootSequence>
  );
}

function DashboardFooter() {
  return (
    <footer
      data-boot-item=""
      className="flex flex-wrap items-center justify-between gap-2 border-t border-crt-dim pt-3 text-[10px] uppercase tracking-[0.3em] text-crt-primary-muted"
    >
      <span>Helios-Kane Industrial // Oracle/9 Mainframe // Console 04</span>
      <Badge variant="muted">@retrofuturism/ui v0.1.0</Badge>
    </footer>
  );
}
