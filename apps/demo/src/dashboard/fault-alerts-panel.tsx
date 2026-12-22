import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  StatusList,
  StatusRow,
  useToast,
  type LogLevel,
  type NoticeTone,
} from "@michal.dabrowski/retrofuturism-ui";
import { useState, type HTMLAttributes, type ReactNode } from "react";

interface ActiveFault {
  id: string;
  tone: NoticeTone;
  title: string;
  description: string;
}

const INITIAL_FAULTS: ActiveFault[] = [
  {
    id: "comms-antenna-2",
    tone: "warning",
    title: "Comms array degraded",
    description: "Antenna 2 gain below 30 dBi. Relay bandwidth reduced to 40%.",
  },
  {
    id: "cryo-bay-3",
    tone: "critical",
    title: "Cryo bay 3 thermal fault",
    description: "Regulator unresponsive. Pod temperature rising above 95 K.",
  },
];

interface FaultAlertsPanelProps extends HTMLAttributes<HTMLElement> {
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
}

export function FaultAlertsPanel({ appendLogEntry, ...props }: FaultAlertsPanelProps) {
  const [activeFaults, setActiveFaults] = useState(INITIAL_FAULTS);
  const { showToast } = useToast();

  const acknowledgeFault = (fault: ActiveFault) => {
    setActiveFaults((currentFaults) => currentFaults.filter((activeFault) => activeFault.id !== fault.id));
    appendLogEntry("success", `Operator acknowledged fault: ${fault.title}`);
    showToast({ title: "Fault acknowledged", description: fault.title, tone: "info" });
  };

  return (
    <Panel tone="warning" {...props}>
      <PanelHeader tag="FLT-03" actions={<Badge variant="warning">{activeFaults.length} active</Badge>}>
        <PanelTitle>Active faults</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex flex-col gap-3">
        {activeFaults.map((fault) => (
          <FaultAlert key={fault.id} fault={fault} onAcknowledge={acknowledgeFault} />
        ))}
        {activeFaults.length === 0 && <AllClearStatus />}
      </PanelContent>
    </Panel>
  );
}

function FaultAlert({ fault, onAcknowledge }: { fault: ActiveFault; onAcknowledge: (fault: ActiveFault) => void }) {
  return (
    <Alert tone={fault.tone} hazard={fault.tone === "warning"}>
      <AlertTitle>{fault.title}</AlertTitle>
      <AlertDescription>{fault.description}</AlertDescription>
      <Button
        size="sm"
        variant={fault.tone === "critical" ? "destructive" : "warning"}
        className="mt-1 self-start"
        onClick={() => onAcknowledge(fault)}
      >
        Acknowledge
      </Button>
    </Alert>
  );
}

function AllClearStatus() {
  return (
    <StatusList className="text-crt-primary">
      <StatusRow label="Fault register" value="All clear" />
    </StatusList>
  );
}
