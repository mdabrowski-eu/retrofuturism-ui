import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@michal.dabrowski/retrofuturism-ui";

export default function DialogExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dock with relay station</DialogTitle>
            <DialogDescription>Docking clamps will engage in 30 seconds.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Abort</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Confirm</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="warning">Open hazard dialog</Button>
        </DialogTrigger>
        <DialogContent variant="hazard">
          <DialogHeader hazardLabel="Danger // Airlock">
            <DialogTitle>Open outer airlock?</DialogTitle>
            <DialogDescription>Cabin atmosphere will be vented to space.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Abort</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="destructive">Vent</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
