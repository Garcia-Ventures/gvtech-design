import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@gv-tech/ui-native';

export default function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button accessibilityLabel="Open dialog">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Theme preview</DialogTitle>
        <DialogDescription>The selected theme applies to this dialog.</DialogDescription>
        <DialogClose asChild>
          <Button accessibilityLabel="Done">Done</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
