import {
  Badge,
  resolveThresholdTone,
  Sparkline,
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
  type LogLevel,
  type SignalTone,
} from "@michal.dabrowski/retrofuturism-ui";
import { useState, type HTMLAttributes, type ReactNode } from "react";
import type { TelemetryReading } from "../hooks/use-telemetry-feed";
import { TelemetryRowContextMenu } from "./telemetry-row-context-menu";

const STATUS_BADGES: Record<SignalTone, { label: string; variant: BadgeProps["variant"]; blinking: boolean }> = {
  nominal: { label: "Nominal", variant: "outline", blinking: false },
  warning: { label: "Caution", variant: "warning", blinking: false },
  critical: { label: "Alarm", variant: "critical", blinking: true },
  muted: { label: "Offline", variant: "muted", blinking: false },
};

const SPARKLINE_SAMPLE_COUNT = 24;

function formatDelta(reading: TelemetryReading): string {
  const sign = reading.delta >= 0 ? "+" : "−";
  return `${sign}${Math.abs(reading.delta).toFixed(reading.channel.fractionDigits)}`;
}

interface TelemetryTableProps {
  readings: readonly TelemetryReading[];
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
}

export function TelemetryTable({ readings, appendLogEntry }: TelemetryTableProps) {
  const [pinnedChannelCode, setPinnedChannelCode] = useState<string | null>(null);
  const togglePin = (channelCode: string) => setPinnedChannelCode((current) => (current === channelCode ? null : channelCode));

  return (
    <Table>
      <TableCaption>
        Telemetry bus // {readings.length} channels // refresh 1.2s // select a row to pin it, right-click for more
      </TableCaption>
      <TelemetryTableHeader />
      <TableBody>
        {readings.map((reading) => (
          <TelemetryRowContextMenu
            key={reading.channel.code}
            reading={reading}
            isPinned={reading.channel.code === pinnedChannelCode}
            onPinnedChange={() => togglePin(reading.channel.code)}
            appendLogEntry={appendLogEntry}
          >
            <TelemetryTableRow
              reading={reading}
              isSelected={reading.channel.code === pinnedChannelCode}
              onSelect={() => togglePin(reading.channel.code)}
            />
          </TelemetryRowContextMenu>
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
        <TableHead className="hidden md:table-cell">Trend</TableHead>
        <TableHead>Status</TableHead>
      </TableRow>
    </TableHeader>
  );
}

interface TelemetryTableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  reading: TelemetryReading;
  isSelected: boolean;
  onSelect: () => void;
}

function TelemetryTableRow({ reading, isSelected, onSelect, ...triggerProps }: TelemetryTableRowProps) {
  const { channel } = reading;
  const tone = resolveThresholdTone(reading.value, channel.thresholds);
  const status = STATUS_BADGES[tone];

  return (
    <TableRow
      {...triggerProps}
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
      <TableCell className="hidden md:table-cell">
        <Sparkline values={reading.history.slice(-SPARKLINE_SAMPLE_COUNT)} tone={tone} label={`${channel.subsystem} trend`} className="h-5 w-24" />
      </TableCell>
      <TableCell>
        <Badge variant={status.variant} blinking={status.blinking}>{status.label}</Badge>
      </TableCell>
    </TableRow>
  );
}
