import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@gv-tech/ui-native';

export default function DeliveryInfo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Delivery details</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Delivery details</DialogTitle>
        <DialogDescription>Orders ship within two business days.</DialogDescription>
        <DialogClose asChild>
          <Button>Got it</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
