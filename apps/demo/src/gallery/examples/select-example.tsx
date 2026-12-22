import {
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function SelectExample() {
  const [destination, setDestination] = useState("");

  return (
    <div className="flex max-w-xs flex-col gap-1.5">
      <Label htmlFor="destination">Destination</Label>
      <Select value={destination} onValueChange={setDestination}>
        <SelectTrigger id="destination">
          <SelectValue placeholder="Select a body" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Inner system</SelectLabel>
            <SelectItem value="luna">Luna</SelectItem>
            <SelectItem value="mars">Mars</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Outer system</SelectLabel>
            <SelectItem value="titan">Titan</SelectItem>
            <SelectItem value="europa" disabled>
              Europa (quarantined)
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
