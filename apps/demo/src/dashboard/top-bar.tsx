import { Badge, CipherText } from "@michal.dabrowski/retrofuturism-ui";
import type { HTMLAttributes } from "react";
import type { AppPage } from "../routing/use-hash-route";
import { CrtEffectToggles } from "./crt-effect-toggles";
import { MissionClock } from "./mission-clock";
import { PageNavigation } from "./page-navigation";
import { ThemeSwitcher } from "./theme-switcher";

interface TopBarProps extends HTMLAttributes<HTMLElement> {
  title: string;
  activePage: AppPage;
  titleDelaySeconds?: number;
}

export function TopBar({ title, activePage, titleDelaySeconds = 0, ...props }: TopBarProps) {
  return (
    <header
      className="flex flex-wrap items-center justify-between gap-4 border border-crt-dim bg-crt-surface/70 px-4 py-3"
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Badge>KESTREL-7</Badge>
        <h1 className="truncate text-sm font-bold uppercase tracking-[0.3em] glow-text">
          <CipherText key={title} text={title} scrambleOn="mount-and-hover" delaySeconds={titleDelaySeconds} />
        </h1>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <PageNavigation activePage={activePage} />
        <MissionClock />
        <CrtEffectToggles />
        <ThemeSwitcher />
      </div>
    </header>
  );
}
