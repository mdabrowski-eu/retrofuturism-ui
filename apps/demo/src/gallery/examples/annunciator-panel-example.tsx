import { AnnunciatorPanel, Button, type Annunciator, type AnnunciatorState } from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

const INITIAL_ANNUNCIATORS: Annunciator[] = [
  { id: "hydraulics", label: "HYD PRESS", state: "nominal" },
  { id: "fuel", label: "FUEL LOW", state: "warning" },
  { id: "fire", label: "ENG FIRE", state: "off" },
  { id: "doors", label: "DOORS", state: "nominal" },
  { id: "oxygen", label: "O2 FLOW", state: "nominal" },
  { id: "gear", label: "GEAR", state: "off" },
  { id: "cabin", label: "CABIN ALT", state: "off" },
  { id: "comms", label: "COMMS", state: "nominal" },
];

const ESCALATION: Record<AnnunciatorState, AnnunciatorState> = {
  off: "nominal",
  nominal: "warning",
  warning: "critical",
  critical: "off",
};

export default function AnnunciatorPanelExample() {
  const [annunciators, setAnnunciators] = useState(INITIAL_ANNUNCIATORS);
  const triggerRandomFault = () => {
    const faultIndex = Math.floor(Math.random() * annunciators.length);
    setAnnunciators((current) =>
      current.map((annunciator, index) => (index === faultIndex ? { ...annunciator, state: ESCALATION[annunciator.state] } : annunciator)),
    );
  };

  return (
    <div className="flex max-w-xl flex-col gap-4">
      <AnnunciatorPanel label="Caution and warning panel" annunciators={annunciators} />
      <Button size="sm" variant="outline" className="self-start" onClick={triggerRandomFault}>
        Cycle a random lamp
      </Button>
    </div>
  );
}
