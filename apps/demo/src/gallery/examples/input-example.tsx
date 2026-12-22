import { Input, Label } from "@michal.dabrowski/retrofuturism-ui";

export default function InputExample() {
  return (
    <div className="grid max-w-md gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="callsign">Callsign</Label>
        <Input id="callsign" placeholder="e.g. KESTREL-7" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="burn">Burn duration (invalid)</Label>
        <Input id="burn" defaultValue="-4" aria-invalid />
      </div>
    </div>
  );
}
