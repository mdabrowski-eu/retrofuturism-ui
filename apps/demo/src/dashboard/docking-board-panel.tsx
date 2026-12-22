import { Panel, PanelContent, PanelHeader, PanelTitle, SplitFlapDisplay } from "@michal.dabrowski/retrofuturism-ui";
import { useState, type HTMLAttributes } from "react";
import { useInterval } from "../hooks/use-interval";

const DOCKING_SCHEDULE = [
  { vessel: "PROSPECTOR", window: "04:12", bay: "BAY 2" },
  { vessel: "HALCYON", window: "06:40", bay: "BAY 1" },
  { vessel: "ERIDANI", window: "DELAYED", bay: "BAY 3" },
  { vessel: "NOSTROMO", window: "09:05", bay: "BAY 2" },
] as const;

const BOARD_ROTATION_MS = 7000;
const BOARD_CELLS = 10;

export function DockingBoardPanel(props: HTMLAttributes<HTMLElement>) {
  const [scheduleIndex, setScheduleIndex] = useState(0);
  useInterval(() => setScheduleIndex((index) => (index + 1) % DOCKING_SCHEDULE.length), BOARD_ROTATION_MS);
  const arrival = DOCKING_SCHEDULE[scheduleIndex] ?? DOCKING_SCHEDULE[0];

  return (
    <Panel {...props}>
      <PanelHeader tag="DCK-08">
        <PanelTitle>Docking schedule</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex flex-col gap-1.5 text-base">
        <SplitFlapDisplay text={arrival.vessel} length={BOARD_CELLS} />
        <div className="flex gap-4">
          <SplitFlapDisplay text={arrival.window} length={7} />
          <SplitFlapDisplay text={arrival.bay} length={5} />
        </div>
      </PanelContent>
    </Panel>
  );
}
