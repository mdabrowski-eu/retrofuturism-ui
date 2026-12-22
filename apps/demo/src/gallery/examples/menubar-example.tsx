import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@michal.dabrowski/retrofuturism-ui";
import { useState } from "react";

export default function MenubarExample() {
  const [isScanlinesOn, setIsScanlinesOn] = useState(true);
  const [isTelemetryOn, setIsTelemetryOn] = useState(false);

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="Ctrl+N">New mission</MenubarItem>
          <MenubarItem shortcut="Ctrl+O">Open log</MenubarItem>
          <MenubarSeparator />
          <MenubarItem disabled>Print manifest</MenubarItem>
          <MenubarItem shortcut="Alt+X">Exit</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel>Overlays</MenubarLabel>
          <MenubarCheckboxItem checked={isScanlinesOn} onCheckedChange={setIsScanlinesOn}>
            Scanlines
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={isTelemetryOn} onCheckedChange={setIsTelemetryOn}>
            Telemetry
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="F1">Contents</MenubarItem>
          <MenubarItem>About</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
