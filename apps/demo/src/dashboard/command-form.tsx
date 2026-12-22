import {
  Button,
  Checkbox,
  cn,
  Input,
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Switch,
  TerminalInput,
  Textarea,
  useToast,
  type LogLevel,
} from "@michal.dabrowski/retrofuturism-ui";
import { useId, useState, type FormEvent, type ReactNode } from "react";

const TARGET_SUBSYSTEMS = ["Navigation", "Life support", "Reactor", "Comms array", "Cryo bay 3"] as const;
const ACKNOWLEDGEMENT_DELAY_MS = 900;

interface CommandDraft {
  targetSubsystem: string;
  command: string;
  burnDurationSeconds: string;
  operatorNotes: string;
  requiresConfirmation: boolean;
  recordsToBlackBox: boolean;
}

const EMPTY_DRAFT: CommandDraft = {
  targetSubsystem: "Navigation",
  command: "",
  burnDurationSeconds: "",
  operatorNotes: "",
  requiresConfirmation: true,
  recordsToBlackBox: true,
};

interface CommandFormProps {
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
}

function useCommandTransmission(appendLogEntry: CommandFormProps["appendLogEntry"]) {
  const { showToast } = useToast();
  return (draft: CommandDraft) => {
    const commandLine = `${draft.targetSubsystem.toUpperCase()} <- ${draft.command.trim()}`;
    appendLogEntry("info", `TX ${commandLine}${draft.recordsToBlackBox ? " [REC]" : ""}`);
    showToast({ title: "Command transmitted", description: commandLine });
    window.setTimeout(() => appendLogEntry("success", `ACK ${commandLine}`), ACKNOWLEDGEMENT_DELAY_MS);
  };
}

export function CommandForm({ appendLogEntry }: CommandFormProps) {
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [isCommandMissing, setIsCommandMissing] = useState(false);
  const transmitCommand = useCommandTransmission(appendLogEntry);
  const updateDraft = (changes: Partial<CommandDraft>) => setDraft((currentDraft) => ({ ...currentDraft, ...changes }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const isMissing = draft.command.trim() === "";
    setIsCommandMissing(isMissing);
    if (isMissing) return;
    transmitCommand(draft);
    setDraft({ ...EMPTY_DRAFT, targetSubsystem: draft.targetSubsystem });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2" noValidate>
      <CommandFields draft={draft} isCommandMissing={isCommandMissing} updateDraft={updateDraft} />
      <CommandOptions draft={draft} updateDraft={updateDraft} />
      <div className="flex flex-wrap gap-2 md:col-span-2">
        <Button type="submit">Transmit</Button>
        <Button type="button" variant="ghost" onClick={() => setDraft(EMPTY_DRAFT)}>
          Clear
        </Button>
      </div>
    </form>
  );
}

interface DraftFieldsProps {
  draft: CommandDraft;
  updateDraft: (changes: Partial<CommandDraft>) => void;
}

function CommandFields({ draft, isCommandMissing, updateDraft }: DraftFieldsProps & { isCommandMissing: boolean }) {
  const fieldId = useId();
  return (
    <>
      <FormField label="Target subsystem" htmlFor={`${fieldId}-target`}>
        <Select value={draft.targetSubsystem} onValueChange={(targetSubsystem) => updateDraft({ targetSubsystem })}>
          <SelectTrigger id={`${fieldId}-target`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Subsystems</SelectLabel>
              {TARGET_SUBSYSTEMS.map((subsystem) => (
                <SelectItem key={subsystem} value={subsystem}>
                  {subsystem}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </FormField>
      <FormField label="Command" htmlFor={`${fieldId}-command`} error={isCommandMissing ? "Command required" : undefined}>
        <TerminalInput
          id={`${fieldId}-command`}
          value={draft.command}
          placeholder="e.g. realign antenna 2"
          aria-invalid={isCommandMissing}
          autoComplete="off"
          onChange={(event) => updateDraft({ command: event.target.value })}
        />
      </FormField>
      <FormField label="Burn duration (s)" htmlFor={`${fieldId}-burn`}>
        <Input
          id={`${fieldId}-burn`}
          inputMode="decimal"
          placeholder="0.0"
          value={draft.burnDurationSeconds}
          onChange={(event) => updateDraft({ burnDurationSeconds: event.target.value })}
        />
      </FormField>
    </>
  );
}

function CommandOptions({ draft, updateDraft }: DraftFieldsProps) {
  const fieldId = useId();
  return (
    <>
      <FormField label="Operator notes" htmlFor={`${fieldId}-notes`} className="md:row-span-2">
        <Textarea
          id={`${fieldId}-notes`}
          placeholder="Optional remarks for the flight record"
          value={draft.operatorNotes}
          onChange={(event) => updateDraft({ operatorNotes: event.target.value })}
        />
      </FormField>
      <div className="flex flex-col justify-end gap-3">
        <div className="flex items-center gap-3">
          <Switch
            id={`${fieldId}-confirm`}
            checked={draft.requiresConfirmation}
            onCheckedChange={(requiresConfirmation) => updateDraft({ requiresConfirmation })}
          />
          <Label htmlFor={`${fieldId}-confirm`}>Require crew confirmation</Label>
        </div>
        <div className="flex items-center gap-3">
          <Checkbox
            id={`${fieldId}-record`}
            checked={draft.recordsToBlackBox}
            onCheckedChange={(checkedState) => updateDraft({ recordsToBlackBox: checkedState === true })}
          />
          <Label htmlFor={`${fieldId}-record`}>Record to black box</Label>
        </div>
      </div>
    </>
  );
}

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

function FormField({ label, htmlFor, error, className, children }: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && (
        <p role="alert" className="text-[11px] uppercase tracking-widest text-crt-critical">
          {error}
        </p>
      )}
    </div>
  );
}
