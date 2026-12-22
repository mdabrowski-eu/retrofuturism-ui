import {
  Badge,
  Panel,
  PanelContent,
  PanelDescription,
  PanelFooter,
  PanelHeader,
  PanelTitle,
} from "@michal.dabrowski/retrofuturism-ui";

// `Card`, `CardHeader`, `CardTitle`, ... are aliases of the Panel components.
export default function PanelExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Panel>
        <PanelHeader tag="NAV-01" actions={<Badge variant="outline">Live</Badge>}>
          <PanelTitle>Navigation</PanelTitle>
          <PanelDescription>Course correction pending</PanelDescription>
        </PanelHeader>
        <PanelContent className="text-xs">Heading 042.7 // Velocity 11.2 km/s</PanelContent>
        <PanelFooter>Updated 00:00:03 ago</PanelFooter>
      </Panel>
      <Panel tone="warning">
        <PanelHeader tag="FLT-02">
          <PanelTitle>Warning tone</PanelTitle>
        </PanelHeader>
        <PanelContent className="text-xs">Use tone="critical" for alarms.</PanelContent>
      </Panel>
    </div>
  );
}
