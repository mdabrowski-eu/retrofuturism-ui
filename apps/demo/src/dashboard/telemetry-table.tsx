import {
  Badge,
  resolveThresholdTone,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  type BadgeProps,
  type SignalTone,
} from "@retrofuturism/ui";
import { useState } from "react";
import { useTelemetryFeed, type TelemetryReading } from "../hooks/use-telemetry-feed";

const STATUS_BADGES: Record<SignalTone, { label: string; variant: BadgeProps["variant"]; blinking: boolean }> = {
  nominal: { label: "Nominal", variant: "outline", blinking: false },
  warning: { label: "Caution", variant: "warning", blinking: false },
  critical: { label: "Alarm", variant: "critical", blinking: true },
  muted: { label: "Offline", variant: "muted", blinking: false },
};

function formatDelta(reading: TelemetryReading): string {
  const sign = reading.delta >= 0 ? "+" : "−";
  return `${sign}${Math.abs(reading.delta).toFixed(reading.channel.fractionDigits)}`;
}

export function TelemetryTable() {
  const readings = useTelemetryFeed();
  const [selectedChannelCode, setSelectedChannelCode] = useState<string | null>(null);

  return (
    <Table>
      <TableCaption>Telemetry bus // {readings.length} channels // refresh 1.2s // select a row to pin it</TableCaption>
      <TelemetryTableHeader />
      <TableBody>
        {readings.map((reading) => (
          <TelemetryTableRow
            key={reading.channel.code}
            reading={reading}
            isSelected={reading.channel.code === selectedChannelCode}
            onSelect={() => setSelectedChannelCode(reading.channel.code === selectedChannelCode ? null : reading.channel.code)}
          />
        ))}
      </TableBody>
    </Table>
  );
}

function TelemetryTableHeader() {
  return (
    <TableHeader>
      <TableRow className="hover:bg-transparent">
        <TableHead>Ch</TableHead>
        <TableHead>Subsystem</TableHead>
        <TableHead numeric>Reading</TableHead>
        <TableHead>Unit</TableHead>
        <TableHead numeric>
          <Tooltip>
            <TooltipTrigger className="cursor-help uppercase tracking-widest">Δ</TooltipTrigger>
            <TooltipContent>Change since previous sample</TooltipContent>
          </Tooltip>
        </TableHead>
        <TableHead>Status</TableHead>
      </TableRow>
    </TableHeader>
  );
}

interface TelemetryTableRowProps {
  reading: TelemetryReading;
  isSelected: boolean;
  onSelect: () => void;
}

function TelemetryTableRow({ reading, isSelected, onSelect }: TelemetryTableRowProps) {
  const { channel } = reading;
  const status = STATUS_BADGES[resolveThresholdTone(reading.value, channel.thresholds)];

  return (
    <TableRow
      data-state={isSelected ? "selected" : undefined}
      aria-selected={isSelected}
      tabIndex={0}
      className="cursor-pointer"
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onSelect();
      }}
    >
      <TableCell className="opacity-70">{channel.code}</TableCell>
      <TableCell className="uppercase tracking-wider">{channel.subsystem}</TableCell>
      <TableCell numeric className="font-semibold">{reading.value.toFixed(channel.fractionDigits)}</TableCell>
      <TableCell className="opacity-70">{channel.unit}</TableCell>
      <TableCell numeric className="opacity-80">{formatDelta(reading)}</TableCell>
      <TableCell>
        <Badge variant={status.variant} blinking={status.blinking}>{status.label}</Badge>
      </TableCell>
    </TableRow>
  );
}
