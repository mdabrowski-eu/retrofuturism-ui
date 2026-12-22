import { Tabs, TabsContent, TabsList, TabsTrigger } from "@michal.dabrowski/retrofuturism-ui";

export default function TabsExample() {
  return (
    <Tabs defaultValue="navigation" className="max-w-lg">
      <TabsList aria-label="Subsystems">
        <TabsTrigger value="navigation">Navigation</TabsTrigger>
        <TabsTrigger value="comms">Comms</TabsTrigger>
        <TabsTrigger value="cargo" disabled>
          Cargo
        </TabsTrigger>
      </TabsList>
      <TabsContent value="navigation" className="text-xs">
        Course plotted. 14 star references locked.
      </TabsContent>
      <TabsContent value="comms" className="text-xs">
        Relay link stable. Next burst in 00:42.
      </TabsContent>
    </Tabs>
  );
}
