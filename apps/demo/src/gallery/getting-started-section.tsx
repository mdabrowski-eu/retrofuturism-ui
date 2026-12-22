import { Panel, PanelContent, PanelDescription, PanelHeader, PanelTitle } from "@michal.dabrowski/retrofuturism-ui";
import { sectionElementId } from "../routing/use-hash-route";
import { CodeBlock } from "./code-block";
import { INSTALL_SNIPPET, PLAIN_CSS_SNIPPET, PROVIDERS_SNIPPET, TAILWIND_CSS_SNIPPET } from "./getting-started-snippets";

export const GETTING_STARTED_SECTION_ID = "getting-started";

function StepHeading({ children }: { children: string }) {
  return <h4 className="text-xs uppercase tracking-[0.3em] text-crt-primary-muted">{children}</h4>;
}

export function GettingStartedSection() {
  return (
    <Panel
      id={sectionElementId(GETTING_STARTED_SECTION_ID)}
      aria-labelledby="getting-started-title"
      className="scroll-mt-4"
    >
      <PanelHeader tag="00">
        <PanelTitle id="getting-started-title">Getting started</PanelTitle>
        <PanelDescription className="normal-case tracking-normal">
          Install, import the styles once, and wrap the app in the providers.
        </PanelDescription>
      </PanelHeader>
      <PanelContent className="flex flex-col gap-4">
        <StepHeading>1 // Install</StepHeading>
        <CodeBlock code={INSTALL_SNIPPET} fileName="terminal" />
        <StepHeading>2 // Styles (pick one)</StepHeading>
        <div className="grid gap-4 xl:grid-cols-2">
          <CodeBlock code={PLAIN_CSS_SNIPPET} fileName="main.tsx" />
          <CodeBlock code={TAILWIND_CSS_SNIPPET} fileName="styles.css" />
        </div>
        <StepHeading>3 // Providers</StepHeading>
        <CodeBlock code={PROVIDERS_SNIPPET} fileName="app.tsx" />
      </PanelContent>
    </Panel>
  );
}
