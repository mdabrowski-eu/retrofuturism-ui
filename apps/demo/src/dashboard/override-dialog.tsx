import {
  Button,
  Checkbox,
  CipherText,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Label,
  TerminalInput,
  useToast,
  type LogLevel,
} from "@michal.dabrowski/retrofuturism-ui";
import { useId, useState, type ReactNode } from "react";

const MINIMUM_AUTHORIZATION_CODE_LENGTH = 4;

interface OverrideDialogProps {
  appendLogEntry: (level: LogLevel, message: ReactNode) => void;
}

function useOverrideAuthorization() {
  const [authorizationCode, setAuthorizationCode] = useState("");
  const [isRiskAcknowledged, setIsRiskAcknowledged] = useState(false);
  const isAuthorized = authorizationCode.trim().length >= MINIMUM_AUTHORIZATION_CODE_LENGTH && isRiskAcknowledged;
  const resetAuthorization = () => {
    setAuthorizationCode("");
    setIsRiskAcknowledged(false);
  };
  return { authorizationCode, setAuthorizationCode, isRiskAcknowledged, setIsRiskAcknowledged, isAuthorized, resetAuthorization };
}

export function OverrideDialog({ appendLogEntry }: OverrideDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const authorization = useOverrideAuthorization();
  const { showToast } = useToast();

  const changeOpenState = (nextIsOpen: boolean) => {
    setIsOpen(nextIsOpen);
    if (!nextIsOpen) authorization.resetAuthorization();
  };

  const executeOverride = () => {
    appendLogEntry("error", "MANUAL OVERRIDE: reactor safety interlocks bypassed by console 04");
    showToast({ title: "Override engaged", description: "Safety interlocks bypassed.", tone: "critical" });
    changeOpenState(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={changeOpenState}>
      <DialogTrigger asChild>
        <Button variant="warning" size="sm">
          Manual override
        </Button>
      </DialogTrigger>
      <DialogContent variant="hazard">
        <OverrideDialogHeader />
        <OverrideAuthorizationFields authorization={authorization} />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Abort</Button>
          </DialogClose>
          <Button variant="destructive" disabled={!authorization.isAuthorized} onClick={executeOverride}>
            Execute override
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function OverrideDialogHeader() {
  return (
    <DialogHeader hazardLabel="Restricted // Level 5">
      <DialogTitle>
        <CipherText text="CONFIRM OVERRIDE" durationSeconds={1.1} delaySeconds={0.35} />
      </DialogTitle>
      <DialogDescription>
        You are about to bypass the reactor safety interlocks under{" "}
        <CipherText text="SPECIAL DIRECTIVE 7-ALPHA" scrambleOn="mount-and-hover" delaySeconds={0.6} />. Crew
        safety is no longer guaranteed. This action is recorded to the black box.
      </DialogDescription>
    </DialogHeader>
  );
}

function OverrideAuthorizationFields({ authorization }: { authorization: ReturnType<typeof useOverrideAuthorization> }) {
  const fieldId = useId();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${fieldId}-code`} className="text-crt-warning/80">
          Authorization code (any {MINIMUM_AUTHORIZATION_CODE_LENGTH}+ characters)
        </Label>
        <TerminalInput
          id={`${fieldId}-code`}
          type="password"
          autoComplete="off"
          value={authorization.authorizationCode}
          onChange={(event) => authorization.setAuthorizationCode(event.target.value)}
          wrapperClassName="border-crt-warning/60 text-crt-warning focus-within:border-crt-warning"
        />
      </div>
      <div className="flex items-center gap-3">
        <Checkbox
          id={`${fieldId}-risk`}
          checked={authorization.isRiskAcknowledged}
          onCheckedChange={(checkedState) => authorization.setIsRiskAcknowledged(checkedState === true)}
          className="border-crt-warning data-[state=checked]:border-crt-warning data-[state=checked]:bg-crt-warning"
        />
        <Label htmlFor={`${fieldId}-risk`} className="text-crt-warning/80">
          I accept the risk to crew and vessel
        </Label>
      </div>
    </div>
  );
}
