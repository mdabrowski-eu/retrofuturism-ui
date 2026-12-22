import {
  Button,
  RETRO_THEMES,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useTheme,
  type RetroTheme,
} from "@michal.dabrowski/retrofuturism-ui";

const THEME_PRESENTATION: Record<RetroTheme, { label: string; description: string }> = {
  phosphor: { label: "Phosphor", description: "P1 green phosphor tube" },
  amber: { label: "Amber", description: "P3 industrial amber tube" },
};

export function ThemeSwitcher() {
  const { theme: activeTheme, setTheme } = useTheme();

  return (
    <div role="group" aria-label="Display theme" className="flex">
      {RETRO_THEMES.map((theme) => (
        <Tooltip key={theme}>
          <TooltipTrigger asChild>
            <Button
              size="sm"
              variant={theme === activeTheme ? "default" : "outline"}
              aria-pressed={theme === activeTheme}
              onClick={() => setTheme(theme)}
              className="-ml-px first:ml-0"
            >
              {THEME_PRESENTATION[theme].label}
            </Button>
          </TooltipTrigger>
          <TooltipContent>{THEME_PRESENTATION[theme].description}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
