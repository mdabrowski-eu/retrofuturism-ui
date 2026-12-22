import { Button } from "@michal.dabrowski/retrofuturism-ui";

export default function ButtonExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Engage</Button>
      <Button variant="outline">Standby</Button>
      <Button variant="warning">Override</Button>
      <Button variant="destructive">Purge</Button>
      <Button variant="ghost">Cancel</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button disabled>Offline</Button>
      <Button asChild variant="outline">
        <a href="#/components">As link</a>
      </Button>
    </div>
  );
}
