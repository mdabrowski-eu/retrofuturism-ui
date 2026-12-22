import { Badge, Panel, PanelContent, PanelHeader, PanelTitle, RadarSweep, type RadarContact } from "@michal.dabrowski/retrofuturism-ui";
import { useState, type HTMLAttributes } from "react";
import { useInterval } from "../hooks/use-interval";

const INITIAL_CONTACTS: RadarContact[] = [
  { id: "prospector", bearingDegrees: 52, distance: 0.7, label: "PROSPECTOR" },
  { id: "relay", bearingDegrees: 205, distance: 0.45, label: "RELAY-E" },
  { id: "debris", bearingDegrees: 118, distance: 0.28, label: "DEBRIS", tone: "warning" },
];

const DRIFT_INTERVAL_MS = 4000;
const DEGREES_PER_DRIFT = 3;
const INBOUND_DISTANCE_PER_DRIFT = 0.015;

function driftContact(contact: RadarContact): RadarContact {
  const isInbound = contact.id === "prospector";
  return {
    ...contact,
    bearingDegrees: (contact.bearingDegrees + DEGREES_PER_DRIFT) % 360,
    distance: isInbound ? Math.max(0.15, contact.distance - INBOUND_DISTANCE_PER_DRIFT) : contact.distance,
  };
}

export function ProximityRadarPanel(props: HTMLAttributes<HTMLElement>) {
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  useInterval(() => setContacts((current) => current.map(driftContact)), DRIFT_INTERVAL_MS);

  return (
    <Panel {...props}>
      <PanelHeader tag="NAV-05" actions={<Badge variant="outline">{contacts.length} contacts</Badge>}>
        <PanelTitle>Proximity radar</PanelTitle>
      </PanelHeader>
      <PanelContent className="grid place-items-center">
        <RadarSweep label="Proximity radar" contacts={contacts} showContactLabels className="w-full max-w-64" />
      </PanelContent>
    </Panel>
  );
}
