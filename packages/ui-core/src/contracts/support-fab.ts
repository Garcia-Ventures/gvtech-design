export interface SupportFabBaseProps {
  supportUrl?: string;
  creatorId: string;
  title?: string;
  description?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  positionClassName?: string;
  buttonClassName?: string;
  panelClassName?: string;
}
