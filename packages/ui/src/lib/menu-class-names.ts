import { cn } from "./class-names";

export const menuSurfaceClassName = cn(
  "z-50 overflow-hidden border border-crt-primary bg-crt-background font-crt text-crt-primary glow-box",
  "motion-safe:data-[state=open]:animate-crt-wipe-down",
);

export const menuItemClassName = cn(
  "relative flex cursor-pointer select-none items-center gap-2 py-1.5 pl-6 pr-3 text-xs uppercase tracking-wider outline-hidden",
  "data-highlighted:bg-crt-primary data-highlighted:text-crt-background",
  "data-disabled:pointer-events-none data-disabled:opacity-40",
);

export const menuLabelClassName = "px-2 py-1 text-[10px] uppercase tracking-widest text-crt-primary-muted";

export const menuSeparatorClassName = "my-1 h-px bg-crt-dim";

export const menuIndicatorClassName = "absolute left-2 inline-flex items-center";

/** DOS-style mnemonic: the first letter is underlined, matching Radix's first-letter typeahead. */
export const mnemonicTextClassName = "block flex-1 first-letter:underline first-letter:underline-offset-2";
