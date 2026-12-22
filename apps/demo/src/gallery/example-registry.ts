import type { ComponentType } from "react";

export interface LoadedExample {
  Preview: ComponentType;
  sourceCode: string;
}

const EXAMPLES_DIRECTORY = "./examples/";

const exampleModules = import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" });

const exampleSources = import.meta.glob<string>("./examples/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
});

export function loadExample(exampleFileName: string): LoadedExample {
  const modulePath = `${EXAMPLES_DIRECTORY}${exampleFileName}.tsx`;
  const Preview = exampleModules[modulePath];
  const sourceCode = exampleSources[modulePath];
  if (!Preview || sourceCode === undefined) {
    throw new Error(`Missing gallery example: ${modulePath}`);
  }
  return { Preview, sourceCode: sourceCode.trimEnd() };
}
