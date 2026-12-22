import { ASCII_SPINNER_FRAMES, AsciiSpinner, type AsciiSpinnerVariant } from "@michal.dabrowski/retrofuturism-ui";

const VARIANTS = Object.keys(ASCII_SPINNER_FRAMES) as AsciiSpinnerVariant[];

export default function AsciiSpinnerExample() {
  return (
    <div className="flex flex-wrap gap-8">
      {VARIANTS.map((variant) => (
        <AsciiSpinner key={variant} variant={variant} label={variant} showLabel />
      ))}
    </div>
  );
}
