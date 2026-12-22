export type GalleryCategory = "Controls" | "Layout & feedback" | "Signature" | "Providers";

export interface GalleryEntry {
  id: string;
  title: string;
  category: GalleryCategory;
  description: string;
  exampleFileName: string;
}

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = ["Controls", "Layout & feedback", "Signature", "Providers"];

export const GALLERY_ENTRIES: readonly GalleryEntry[] = [
  {
    id: "button",
    title: "Button",
    category: "Controls",
    description: "Square, uppercase action with inverted hover. Five variants, four sizes and asChild for links.",
    exampleFileName: "button-example",
  },
  {
    id: "input",
    title: "Input & Label",
    category: "Controls",
    description: "Text field with phosphor focus ring. aria-invalid switches it to the critical colour.",
    exampleFileName: "input-example",
  },
  {
    id: "terminal-input",
    title: "TerminalInput",
    category: "Controls",
    description: "Command-line style input with a prompt and a blinking block cursor that follows the caret.",
    exampleFileName: "terminal-input-example",
  },
  {
    id: "textarea",
    title: "Textarea",
    category: "Controls",
    description: "Multi-line text field sharing the Input styling.",
    exampleFileName: "textarea-example",
  },
  {
    id: "checkbox",
    title: "Checkbox",
    category: "Controls",
    description: "Radix checkbox with checked, indeterminate and disabled states.",
    exampleFileName: "checkbox-example",
  },
  {
    id: "switch",
    title: "Switch",
    category: "Controls",
    description: "Binary toggle with an inverted thumb when on.",
    exampleFileName: "switch-example",
  },
  {
    id: "select",
    title: "Select",
    category: "Controls",
    description: "Radix select with groups, labels, separators and disabled items.",
    exampleFileName: "select-example",
  },
  {
    id: "tabs",
    title: "Tabs",
    category: "Controls",
    description: "Keyboard-navigable tabs; the active trigger is inverted.",
    exampleFileName: "tabs-example",
  },
  {
    id: "dialog",
    title: "Dialog",
    category: "Layout & feedback",
    description: "Modal with a CRT power-on entrance. The hazard variant adds a striped warning band.",
    exampleFileName: "dialog-example",
  },
  {
    id: "panel",
    title: "Panel / Card",
    category: "Layout & feedback",
    description: "Bracketed container with optional tag, actions and tone. Card* names are aliases.",
    exampleFileName: "panel-example",
  },
  {
    id: "table",
    title: "Table",
    category: "Layout & feedback",
    description: "Dense data table. numeric cells use right-aligned tabular numerals.",
    exampleFileName: "table-example",
  },
  {
    id: "alert",
    title: "Alert",
    category: "Layout & feedback",
    description: "Inline notice in info, warning or critical tone, with optional hazard stripes.",
    exampleFileName: "alert-example",
  },
  {
    id: "toast",
    title: "Toast",
    category: "Layout & feedback",
    description: "Transient notifications queued through the useToast hook.",
    exampleFileName: "toast-example",
  },
  {
    id: "tooltip",
    title: "Tooltip",
    category: "Layout & feedback",
    description: "Hover and focus hint rendered in a portal.",
    exampleFileName: "tooltip-example",
  },
  {
    id: "badge",
    title: "Badge",
    category: "Layout & feedback",
    description: "Compact status label. blinking draws attention to alarms.",
    exampleFileName: "badge-example",
  },
  {
    id: "segmented-bar",
    title: "SegmentedBar",
    category: "Signature",
    description: "Segmented meter that changes tone when crossing warning and critical thresholds.",
    exampleFileName: "segmented-bar-example",
  },
  {
    id: "status-row",
    title: "StatusRow",
    category: "Signature",
    description: "Label, dotted leader and value. Wrap rows in StatusList for a definition list.",
    exampleFileName: "status-row-example",
  },
  {
    id: "terminal-log",
    title: "TerminalLog",
    category: "Signature",
    description: "Timestamped, levelled log that sticks to the bottom while new entries arrive.",
    exampleFileName: "terminal-log-example",
  },
  {
    id: "crt-frame",
    title: "CRTFrame",
    category: "Signature",
    description: "Monitor bezel with its own local scanlines and vignette.",
    exampleFileName: "crt-frame-example",
  },
  {
    id: "cipher-text",
    title: "CipherText",
    category: "Signature",
    description: "Scrambles characters before resolving to the real text. Screen readers get the plain text.",
    exampleFileName: "cipher-text-example",
  },
  {
    id: "boot-sequence",
    title: "BootSequence",
    category: "Signature",
    description: "Types boot lines, then reveals every [data-boot-item] child in sequence.",
    exampleFileName: "boot-sequence-example",
  },
  {
    id: "blinking-cursor",
    title: "BlinkingCursor",
    category: "Signature",
    description: "Inline block cursor with a phosphor-decay blink.",
    exampleFileName: "blinking-cursor-example",
  },
  {
    id: "theme-provider",
    title: "ThemeProvider",
    category: "Providers",
    description: "Holds the phosphor or amber theme. Read and change it with useTheme.",
    exampleFileName: "theme-provider-example",
  },
  {
    id: "crt-provider",
    title: "CRTProvider",
    category: "Providers",
    description: "Draws screen-wide scanlines, vignette and flicker. Control the effects with useCRT.",
    exampleFileName: "crt-provider-example",
  },
];
