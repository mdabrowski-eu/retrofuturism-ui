import { Badge, Panel, PanelContent, PanelDescription, PanelHeader, PanelTitle } from "@michal.dabrowski/retrofuturism-ui";
import { componentSectionHref, sectionElementId } from "../routing/use-hash-route";
import { CodeBlock } from "./code-block";
import { loadExample } from "./example-registry";
import type { GalleryEntry } from "./gallery-entries";

interface ComponentShowcaseProps {
  entry: GalleryEntry;
  sequenceNumber: number;
}

export function ComponentShowcase({ entry, sequenceNumber }: ComponentShowcaseProps) {
  const { Preview, sourceCode } = loadExample(entry.exampleFileName);
  const headingId = `${sectionElementId(entry.id)}-title`;

  return (
    <Panel id={sectionElementId(entry.id)} aria-labelledby={headingId} className="scroll-mt-4">
      <PanelHeader
        tag={String(sequenceNumber).padStart(2, "0")}
        actions={<Badge variant="muted">{entry.category}</Badge>}
      >
        <PanelTitle id={headingId}>
          <a href={componentSectionHref(entry.id)} className="hover:underline">
            {entry.title}
          </a>
        </PanelTitle>
        <PanelDescription className="normal-case tracking-normal">{entry.description}</PanelDescription>
      </PanelHeader>
      <PanelContent className="flex flex-col gap-4">
        <div className="border border-dashed border-crt-dim p-5">
          <Preview />
        </div>
        <CodeBlock code={sourceCode} fileName={`${entry.exampleFileName}.tsx`} />
      </PanelContent>
    </Panel>
  );
}
