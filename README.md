# Retrofuturism UI

[![Demo site](https://github.com/mdabrowski-eu/retrofuturism-ui/actions/workflows/demo-pages.yml/badge.svg)](https://github.com/mdabrowski-eu/retrofuturism-ui/actions/workflows/demo-pages.yml)

**Live demo:** [Mission Control dashboard](https://mdabrowski-eu.github.io/retrofuturism-ui/) · [Component reference](https://mdabrowski-eu.github.io/retrofuturism-ui/#/components)

A React + TypeScript component library with a 1970s/80s CRT terminal aesthetic: phosphor-green and industrial-amber themes, scanlines, framed panels, segmented gauges and GSAP-driven "signature" animations. Built on Radix UI primitives, Tailwind CSS v4, `class-variance-authority` and GSAP.

```
packages/ui     @michal.dabrowski/retrofuturism-ui   – the publishable library (ESM + CJS + .d.ts + CSS)
apps/demo       @retrofuturism/demo – "Mission Control" dashboard + component reference page
```

The demo has two pages: the dashboard at `#/` and a component reference at `#/components`, which renders every component live next to its usage snippet. Each snippet is the source of a file in `apps/demo/src/gallery/examples/`, so preview and code never drift; add a file there and an entry in `gallery-entries.ts` to document a new component.

Every push to `main` runs `.github/workflows/demo-pages.yml`: type-check, unit tests and a full build, then a deploy of `apps/demo/dist` to GitHub Pages. Pull requests run the same checks without deploying.

## Workspace scripts

Requires Node 20.19+ and pnpm 10.

| Command          | What it does                                                         |
| ---------------- | -------------------------------------------------------------------- |
| `pnpm install`   | Install all workspace dependencies                                   |
| `pnpm dev`       | Build the library once, then watch it and run the demo on Vite       |
| `pnpm build`     | Build the library, then type-check and build the demo                |
| `pnpm build:ui`  | Build only `packages/ui` into `packages/ui/dist`                     |
| `pnpm typecheck` | Build the library types and type-check every package                 |
| `pnpm test`      | Run the library's Vitest unit tests (pure logic in `src/lib`)        |
| `pnpm preview`   | Serve the production build of the demo                               |

The library build emits `dist/index.js` (ESM), `dist/index.cjs` (CJS), `dist/index.d.ts` (+ per-module declarations), `dist/styles.css` (compiled, self-contained), `dist/theme.css` (Tailwind v4 tokens) and `dist/fonts.css` (IBM Plex Mono from Google Fonts).

## Using it in another project

```bash
npm install @michal.dabrowski/retrofuturism-ui react react-dom
```

### 1. Import the CSS

**Plain CSS (no Tailwind needed)** – import the compiled stylesheet once at your app entry:

```ts
import "@michal.dabrowski/retrofuturism-ui/fonts.css"; // optional: IBM Plex Mono via Google Fonts
import "@michal.dabrowski/retrofuturism-ui/styles.css";
```

**Tailwind v4 project** – share one Tailwind pipeline so you can also use the tokens (`bg-crt-background`, `text-crt-primary`, `border-crt-dim`, `glow-text`, `hazard-stripes`, …) in your own markup:

```css
/* app.css */
@import "tailwindcss";
@import "@michal.dabrowski/retrofuturism-ui/theme.css";
@source "../node_modules/@michal.dabrowski/retrofuturism-ui/dist";
```

### 2. Wrap your app

```tsx
import { CRTProvider, ThemeProvider, ToasterProvider, TooltipProvider } from "@michal.dabrowski/retrofuturism-ui";

export function App() {
  return (
    <ThemeProvider defaultTheme="phosphor">
      <CRTProvider defaultEffects={{ scanlines: true, vignette: true, flicker: false }}>
        <TooltipProvider>
          <ToasterProvider>{/* your screens */}</ToasterProvider>
        </TooltipProvider>
      </CRTProvider>
    </ThemeProvider>
  );
}
```

### 3. Use the components

```tsx
import {
  Button, CipherText, Panel, PanelContent, PanelHeader, PanelTitle,
  SegmentedBar, StatusList, StatusRow, TerminalLog, useToast,
} from "@michal.dabrowski/retrofuturism-ui";

function ReactorPanel() {
  const { showToast } = useToast();
  return (
    <Panel>
      <PanelHeader tag="SYS-01">
        <PanelTitle><CipherText text="REACTOR STATUS" /></PanelTitle>
      </PanelHeader>
      <PanelContent className="flex flex-col gap-4">
        <StatusList>
          <StatusRow label="Life support" value="Nominal" />
          <StatusRow label="Cryo bay 3" value="Fault" tone="critical" />
        </StatusList>
        <SegmentedBar label="O2" value={19.1} max={25} warningThreshold={19.5} criticalThreshold={18} alertWhen="below" />
        <TerminalLog entries={[{ id: 1, timestamp: Date.now(), level: "success", message: "Loop A synchronised" }]} />
        <Button onClick={() => showToast({ title: "Purge started", tone: "warning" })}>Purge</Button>
      </PanelContent>
    </Panel>
  );
}
```

## Theming

- `ThemeProvider` writes `data-theme="phosphor" | "amber"` on `<html>`, so portalled Radix content (dialogs, selects, tooltips, toasts) shares the palette. Without the provider, set the attribute yourself.
- Every colour is a CSS variable (`--rf-background`, `--rf-surface`, `--rf-primary`, `--rf-primary-muted`, `--rf-dim`, `--rf-warning`, `--rf-critical`, `--rf-font-mono`). Tokens live in `@layer base`, so a plain unlayered rule overrides them:

```css
[data-theme="phosphor"] { --rf-primary: #4dff88; }
```

## Components

| Group | Components |
| --- | --- |
| Core (Radix-backed where applicable) | `Button`, `Input`, `TerminalInput`, `Textarea`, `Label`, `Checkbox`, `Switch`, `Select*`, `Tabs*`, `Dialog*` (`variant="hazard"`), `Panel*` / `Card*`, `Badge`, `Table*`, `Alert*`, `Toast*` + `ToasterProvider`/`useToast`, `Tooltip*` |
| Controls | `Knob`, `GuardedSwitch`, `HoldToConfirmButton`, `CodeEntry`, `CommandPalette`, `Menubar*`, `ContextMenu*` |
| Instruments | `Oscilloscope`, `StripChart`, `Sparkline`, `RadarSweep`, `AnalogGauge`, `SevenSegmentDisplay`, `SplitFlapDisplay`, `AnnunciatorPanel`, `HexDump` |
| Text mode | `TeletypeText`, `AsciiProgress`, `AsciiSpinner`, `Ticker`, `TerminalWindow` |
| Signature | `SegmentedBar`, `StatusList`/`StatusRow`, `TerminalLog`, `CRTFrame`, `CRTProvider`/`useCRT`, `CipherText`, `BootSequence`, `BlinkingCursor` |
| Screen effects | `SignalLoss`, `CRTPowerScreen`, `useDegauss` |
| Utilities | `cn`, `buttonVariants`, `badgeVariants`, `panelVariants`, `resolveThresholdTone`, `resolveAlertZones`, `usePrefersReducedMotion`, `OSCILLOSCOPE_WAVEFORMS`, `ASCII_SPINNER_FRAMES`, `SPLIT_FLAP_CHARACTERS` |

## Motion and accessibility

- GSAP (via `useGSAP` for automatic cleanup) drives the signature moments: `CipherText` scramble, `BootSequence` power-on, the dialog's CRT power-on, the `Alert` scanline wipe, the block cursor, the `AnalogGauge` needle, `SplitFlapDisplay` flaps, `TeletypeText`, the hold-to-confirm fill and the power-off/degauss transitions. Canvas instruments (`Oscilloscope`, `SignalLoss` static) share GSAP's ticker. `RadarSweep` and `Ticker` are pure CSS. Hover, focus and tab highlights are plain CSS.
- `prefers-reduced-motion: reduce` disables every GSAP timeline, the CSS enter/exit animations, blinking and the flicker/scanline roll. Animated instruments render a single still frame, and `Ticker` becomes a static, scrollable strip.
- `CipherText`, `TeletypeText` and `SplitFlapDisplay` expose their final text to assistive technology through a visually hidden copy, so screen readers never hear the animation. Instruments carry `role="img"`/`"meter"`/`"slider"`/`"progressbar"` with text equivalents, and `AnnunciatorPanel` announces new alarms through an assertive live region.
- All CRT overlays are `aria-hidden` and `pointer-events: none`.
