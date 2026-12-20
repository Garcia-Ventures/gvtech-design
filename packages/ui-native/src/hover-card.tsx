import type { HoverCardContentBaseProps } from '@gv-tech/ui-core';
import * as HoverCardPrimitive from '@rn-primitives/hover-card';
import * as React from 'react';

import { wrapTextChildren } from './lib/render-native';
import { cn } from './lib/utils';

export const HoverCard = HoverCardPrimitive.Root;

export const HoverCardTrigger = React.forwardRef<
  React.ComponentRef<typeof HoverCardPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Trigger>
>(({ children, ...props }, ref) => (
  <HoverCardPrimitive.Trigger ref={ref} {...props}>
    {wrapTextChildren(children as React.ReactNode)}
  </HoverCardPrimitive.Trigger>
));
HoverCardTrigger.displayName = HoverCardPrimitive.Trigger?.displayName || 'HoverCardTrigger';

export const HoverCardContent = React.forwardRef<
  React.ComponentRef<typeof HoverCardPrimitive.Content>,
  HoverCardContentBaseProps
>(({ className, children, ...props }, ref) => {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        ref={ref}
        className={cn(
          'bg-popover text-popover-foreground border-border z-50 w-64 rounded-md border p-4 shadow-md',
          className,
        )}
        {...props}
      >
        {children}
      </HoverCardPrimitive.Content>
    </HoverCardPrimitive.Portal>
  );
});
HoverCardContent.displayName = HoverCardPrimitive.Content?.displayName || 'HoverCardContent';
