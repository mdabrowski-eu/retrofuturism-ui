import { HoldToConfirmButton, useToast } from "@michal.dabrowski/retrofuturism-ui";

export default function HoldToConfirmButtonExample() {
  const { showToast } = useToast();

  return (
    <div className="flex flex-wrap items-center gap-4">
      <HoldToConfirmButton onConfirm={() => showToast({ title: "Abort sequence initiated", tone: "critical" })}>
        Hold to abort
      </HoldToConfirmButton>
      <HoldToConfirmButton tone="warning" size="sm" holdDurationMilliseconds={800} onConfirm={() => showToast({ title: "Cache purged" })}>
        Purge cache
      </HoldToConfirmButton>
    </div>
  );
}
