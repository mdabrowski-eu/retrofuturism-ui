export const INSTALL_SNIPPET = `pnpm add @michal.dabrowski/retrofuturism-ui react react-dom`;

export const PLAIN_CSS_SNIPPET = `// main.tsx — prebuilt stylesheet, no Tailwind required
import "@michal.dabrowski/retrofuturism-ui/fonts.css";
import "@michal.dabrowski/retrofuturism-ui/styles.css";`;

export const TAILWIND_CSS_SNIPPET = `/* styles.css — Tailwind v4 apps share tokens and utilities */
@import "tailwindcss";
@import "@michal.dabrowski/retrofuturism-ui/theme.css";
@source "../node_modules/@michal.dabrowski/retrofuturism-ui/dist";`;

export const PROVIDERS_SNIPPET = `import {
  CRTProvider,
  ThemeProvider,
  ToasterProvider,
  TooltipProvider,
} from "@michal.dabrowski/retrofuturism-ui";

export function App() {
  return (
    <ThemeProvider defaultTheme="phosphor">
      <CRTProvider defaultEffects={{ scanlines: true, vignette: true, flicker: false, glow: true }}>
        <TooltipProvider>
          <ToasterProvider>
            <YourScreens />
          </ToasterProvider>
        </TooltipProvider>
      </CRTProvider>
    </ThemeProvider>
  );
}`;
