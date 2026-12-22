import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@michal.dabrowski/retrofuturism-ui";

// Requires <TooltipProvider> higher in the tree.
export default function TooltipExample() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover or focus me</Button>
      </TooltipTrigger>
      <TooltipContent side="right">Primary thruster array</TooltipContent>
    </Tooltip>
  );
}
