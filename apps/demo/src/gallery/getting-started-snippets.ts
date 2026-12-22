export const INSTALL_SNIPPET = `pnpm add @retrofuturism/ui react react-dom`;

export const PLAIN_CSS_SNIPPET = `// main.tsx — prebuilt stylesheet, no Tailwind required
import "@retrofuturism/ui/fonts.css";
import "@retrofuturism/ui/styles.css";`;

export const TAILWIND_CSS_SNIPPET = `/* styles.css — Tailwind v4 apps share tokens and utilities */
@import "tailwindcss";
@import "@retrofuturism/ui/theme.css";
@source "../node_modules/@retrofuturism/ui/dist";`;

export const PROVIDERS_SNIPPET = `import {
  CRTProvider,
  ThemeProvider,
  ToasterProvider,
  TooltipProvider,
} from "@retrofuturism/ui";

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
