import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function ContextMenuExample() {
  const [isPinned, setIsPinned] = useState(false);
  const [lastAction, setLastAction] = useState("none");

  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-32 max-w-sm place-content-center border border-dashed border-crt-dim font-crt text-xs uppercase tracking-widest text-crt-primary-muted">
        Right-click this sector · last action: {lastAction}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Sector 7G</ContextMenuLabel>
        <ContextMenuItem shortcut="Enter" onSelect={() => setLastAction("scan")}>
          Scan
        </ContextMenuItem>
        <ContextMenuItem shortcut="Ctrl+C" onSelect={() => setLastAction("copy")}>
          Copy coordinates
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={isPinned} onCheckedChange={setIsPinned}>
          Pin to overview
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
