import { Button, RETRO_THEMES, useTheme } from "@michal.dabrowski/retrofuturism-ui";

// Requires <ThemeProvider> at the root; it sets data-theme on <html>.
export default function ThemeProviderExample() {
  const { theme, setTheme, toggleTheme } = useTheme();

  return (
    <div className="flex flex-wrap items-center gap-3">
      {RETRO_THEMES.map((themeName) => (
        <Button
          key={themeName}
          size="sm"
          variant={themeName === theme ? "default" : "outline"}
          onClick={() => setTheme(themeName)}
        >
          {themeName}
        </Button>
      ))}
      <Button size="sm" variant="ghost" onClick={toggleTheme}>
        Toggle
      </Button>
    </div>
  );
}
