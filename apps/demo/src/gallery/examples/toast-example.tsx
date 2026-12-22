import { Button, useToast } from "@michal.dabrowski/retrofuturism-ui";

// Requires <ToasterProvider> higher in the tree.
export default function ToastExample() {
  const { showToast } = useToast();

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" onClick={() => showToast({ title: "Burst sent", description: "Relay acknowledged." })}>
        Info toast
      </Button>
      <Button variant="warning" onClick={() => showToast({ title: "Low fuel", tone: "warning" })}>
        Warning toast
      </Button>
      <Button
        variant="destructive"
        onClick={() => showToast({ title: "Reactor scram", tone: "critical", durationMs: 8000 })}
      >
        Critical toast
      </Button>
    </div>
  );
}
