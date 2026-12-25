// Shared Toast contracts.
// Feedback pattern — web uses shadcn/sonner, native uses a custom View.

export const toastVariantValues = ['default', 'destructive'] as const;
export type ToastVariant = (typeof toastVariantValues)[number] | null;

// Platform-agnostic props shared by every Toast implementation.
export interface ToastBaseProps {
  /** Milliseconds until dismissal. Defaults to 5000. Use Infinity to keep the toast open. */
  duration?: number;
  variant?: ToastVariant;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  onDismiss?: () => void;
}
