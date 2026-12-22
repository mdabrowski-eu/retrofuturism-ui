import { Badge } from "@michal.dabrowski/retrofuturism-ui";

export default function BadgeExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>Online</Badge>
      <Badge variant="outline">Nominal</Badge>
      <Badge variant="muted">Standby</Badge>
      <Badge variant="warning">Caution</Badge>
      <Badge variant="critical" blinking>
        Alarm
      </Badge>
    </div>
  );
}
