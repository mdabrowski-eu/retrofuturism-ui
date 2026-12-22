import { RadarSweep, type RadarContact } from "@michal.dabrowski/retrofuturism-ui";

const CONTACTS: RadarContact[] = [
  { id: "freighter", bearingDegrees: 40, distance: 0.62, label: "FRT-12" },
  { id: "debris", bearingDegrees: 145, distance: 0.35, label: "DEBRIS", tone: "warning" },
  { id: "unknown", bearingDegrees: 290, distance: 0.8, label: "UNKNOWN", tone: "critical" },
];

export default function RadarSweepExample() {
  return <RadarSweep label="Proximity radar" contacts={CONTACTS} showContactLabels />;
}
