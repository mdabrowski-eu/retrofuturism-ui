import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useControllableState } from "../hooks/use-controllable-state";
import { useIsomorphicLayoutEffect } from "../hooks/use-isomorphic-layout-effect";

export const RETRO_THEMES = ["phosphor", "amber"] as const;

export type RetroTheme = (typeof RETRO_THEMES)[number];

export interface ThemeContextValue {
  theme: RetroTheme;
  setTheme: (theme: RetroTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getNextTheme(currentTheme: RetroTheme): RetroTheme {
  const currentIndex = RETRO_THEMES.indexOf(currentTheme);
  return RETRO_THEMES[(currentIndex + 1) % RETRO_THEMES.length] ?? currentTheme;
}

export interface ThemeProviderProps {
  theme?: RetroTheme;
  defaultTheme?: RetroTheme;
  onThemeChange?: (theme: RetroTheme) => void;
  children: ReactNode;
}

/**
 * Writes `data-theme` on `<html>` so that portalled Radix content (dialogs,
 * selects, tooltips, toasts) inherits the same palette as the page.
 */
export function ThemeProvider({ theme, defaultTheme = "phosphor", onThemeChange, children }: ThemeProviderProps) {
  const [activeTheme, setActiveTheme] = useControllableState({
    value: theme,
    defaultValue: defaultTheme,
    onChange: onThemeChange,
  });

  useIsomorphicLayoutEffect(() => {
    document.documentElement.dataset.theme = activeTheme;
  }, [activeTheme]);

  const contextValue = useMemo(
    () => ({ theme: activeTheme, setTheme: setActiveTheme, toggleTheme: () => setActiveTheme(getNextTheme(activeTheme)) }),
    [activeTheme, setActiveTheme],
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const contextValue = useContext(ThemeContext);
  if (!contextValue) throw new Error("useTheme must be used inside <ThemeProvider>.");
  return contextValue;
}
