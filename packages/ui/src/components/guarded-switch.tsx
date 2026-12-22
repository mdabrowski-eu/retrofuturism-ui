import { useId, type ReactNode } from "react";
import { useControllableState } from "../hooks/use-controllable-state";
import { cn, focusRingClassName } from "../lib/class-names";
import { Label } from "./label";
import { Switch, type SwitchProps } from "./switch";

export interface GuardedSwitchProps extends Omit<SwitchProps, "id"> {
  label: ReactNode;
  /** Text stencilled on the safety cover. */
  coverLabel?: string;
  isCoverOpen?: boolean;
  defaultCoverOpen?: boolean;
  onCoverOpenChange?: (isCoverOpen: boolean) => void;
  className?: string;
}

interface SafetyCoverProps {
  isOpen: boolean;
  coverLabel: string;
  controlsId: string;
  onToggle: () => void;
}

function SafetyCover({ isOpen, coverLabel, controlsId, onToggle }: SafetyCoverProps) {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={controlsId}
      aria-label={isOpen ? `Close ${coverLabel} cover` : `Lift ${coverLabel} cover`}
      onClick={onToggle}
      className={cn(
        "absolute inset-0 flex cursor-pointer items-center justify-center border border-crt-warning bg-crt-background text-crt-warning",
        "origin-top transition-transform duration-200 ease-[steps(5)] motion-reduce:transition-none",
        isOpen && "[transform:perspective(140px)_rotateX(-155deg)]",
        focusRingClassName,
      )}
    >
      <span aria-hidden="true" className="hazard-stripes absolute inset-0 opacity-70" />
      <span
        aria-hidden="true"
        className={cn("relative bg-crt-background px-1 text-[9px] font-bold tracking-[0.25em]", isOpen && "invisible")}
      >
        {coverLabel}
      </span>
    </button>
  );
}

/** A switch under a flip-up safety cover: lift the cover first, then throw the switch. */
export function GuardedSwitch({
  label,
  coverLabel = "ARM",
  isCoverOpen,
  defaultCoverOpen = false,
  onCoverOpenChange,
  disabled,
  className,
  ...switchProps
}: GuardedSwitchProps) {
  const switchId = useId();
  const [isOpen, setIsOpen] = useControllableState({
    value: isCoverOpen,
    defaultValue: defaultCoverOpen,
    onChange: onCoverOpenChange,
  });

  return (
    <div className={cn("inline-flex w-fit flex-col items-center gap-2 pt-9 font-crt", className)}>
      <div className="relative border border-crt-dim bg-crt-surface px-3 py-2.5">
        <Switch id={switchId} disabled={disabled || !isOpen} {...switchProps} />
        <SafetyCover isOpen={isOpen} coverLabel={coverLabel} controlsId={switchId} onToggle={() => setIsOpen(!isOpen)} />
      </div>
      <Label htmlFor={switchId}>{label}</Label>
    </div>
  );
}
