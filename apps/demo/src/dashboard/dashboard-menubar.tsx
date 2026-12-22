import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
  RETRO_THEMES,
  useCRT,
  useTheme,
  type CRTEffectName,
} from "@michal.dabrowski/retrofuturism-ui";
import { PAGE_HREFS } from "../routing/use-hash-route";

export interface DashboardActions {
  openCommandPalette: () => void;
  degauss: () => void;
  clearLog: () => void;
}

const VIEW_EFFECTS: ReadonlyArray<{ effectName: CRTEffectName; label: string }> = [
  { effectName: "scanlines", label: "Scanlines" },
  { effectName: "flicker", label: "Flicker" },
  { effectName: "vignette", label: "Vignette" },
  { effectName: "glow", label: "Glow" },
];

export function DashboardMenubar({ actions }: { actions: DashboardActions }) {
  return (
    <Menubar aria-label="Console menu">
      <ConsoleMenu actions={actions} />
      <ViewMenu />
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="F1" onSelect={() => void (window.location.hash = PAGE_HREFS.components)}>
            Component reference
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

function ConsoleMenu({ actions }: { actions: DashboardActions }) {
  return (
    <MenubarMenu>
      <MenubarTrigger>Console</MenubarTrigger>
      <MenubarContent>
        <MenubarItem shortcut="Ctrl+K" onSelect={actions.openCommandPalette}>
          Command palette
        </MenubarItem>
        <MenubarItem onSelect={actions.degauss}>Degauss monitor</MenubarItem>
        <MenubarSeparator />
        <MenubarItem onSelect={actions.clearLog}>Wipe log buffer</MenubarItem>
        <MenubarItem disabled>Print flight manifest</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  );
}

function ViewMenu() {
  const { effects, setEffect } = useCRT();
  const { theme: activeTheme, setTheme } = useTheme();
  return (
    <MenubarMenu>
      <MenubarTrigger>View</MenubarTrigger>
      <MenubarContent>
        <MenubarLabel>CRT effects</MenubarLabel>
        {VIEW_EFFECTS.map(({ effectName, label }) => (
          <MenubarCheckboxItem key={effectName} checked={effects[effectName]} onCheckedChange={(isOn) => setEffect(effectName, isOn)}>
            {label}
          </MenubarCheckboxItem>
        ))}
        <MenubarSeparator />
        <MenubarLabel>Phosphor</MenubarLabel>
        {RETRO_THEMES.map((theme) => (
          <MenubarCheckboxItem key={theme} checked={theme === activeTheme} onCheckedChange={() => setTheme(theme)}>
            {theme}
          </MenubarCheckboxItem>
        ))}
      </MenubarContent>
    </MenubarMenu>
  );
}
