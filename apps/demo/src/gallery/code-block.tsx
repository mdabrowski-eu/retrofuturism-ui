import { Button, cn, useToast } from "@michal.dabrowski/retrofuturism-ui";

interface CodeBlockProps {
  code: string;
  fileName?: string;
  className?: string;
}

function useCopyToClipboard() {
  const { showToast } = useToast();
  return async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast({ title: "Snippet copied", durationMs: 2000 });
    } catch {
      showToast({ title: "Clipboard unavailable", tone: "warning" });
    }
  };
}

export function CodeBlock({ code, fileName, className }: CodeBlockProps) {
  const copyToClipboard = useCopyToClipboard();

  return (
    <figure className={cn("min-w-0 border border-crt-dim bg-crt-background", className)}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-crt-dim px-3 py-1.5 text-[0.65rem] uppercase tracking-widest text-crt-primary-muted">
        <span className="truncate">{fileName ?? "snippet"}</span>
        <Button size="sm" variant="ghost" onClick={() => void copyToClipboard(code)}>
          Copy
        </Button>
      </figcaption>
      <pre className="scrollbar-crt max-h-96 overflow-auto p-4 text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
