import { Label, Textarea } from "@michal.dabrowski/retrofuturism-ui";

export default function TextareaExample() {
  return (
    <div className="flex max-w-md flex-col gap-1.5">
      <Label htmlFor="flight-notes">Flight record</Label>
      <Textarea id="flight-notes" placeholder="Operator remarks" />
    </div>
  );
}
