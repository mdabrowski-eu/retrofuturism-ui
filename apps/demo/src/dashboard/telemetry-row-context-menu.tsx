import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
  useToast,
  type LogLevel,
} from "@michal.dabrowski/retrofuturism-ui";
import type { ReactElement, ReactNode } from "react";
import type { TelemetryReading } from "../hooks/use-telemetry-feed";

interface TelemetryRowContextMenuProps {
  reading: TelemetryReading;
  isPinned: boolean;
  onPinnedChange: (isPinned: boolean) => void;
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
  children: ReactElement;
}

function describeReading({ channel, value }: TelemetryReading): string {
  return `${channel.code} ${channel.subsystem}: ${value.toFixed(channel.fractionDigits)} ${channel.unit}`;
}

export function TelemetryRowContextMenu({ reading, isPinned, onPinnedChange, appendLogEntry, children }: TelemetryRowContextMenuProps) {
  const { showToast } = useToast();
  const copyReading = () => {
    void navigator.clipboard?.writeText(describeReading(reading));
    showToast({ title: "Reading copied", description: describeReading(reading) });
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>{reading.channel.code}</ContextMenuLabel>
        <ContextMenuCheckboxItem checked={isPinned} onCheckedChange={onPinnedChange}>
          Pin channel
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem onSelect={() => appendLogEntry("info", `Operator note // ${describeReading(reading)}`)}>
          Log reading
        </ContextMenuItem>
        <ContextMenuItem onSelect={copyReading}>
          Copy reading
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
