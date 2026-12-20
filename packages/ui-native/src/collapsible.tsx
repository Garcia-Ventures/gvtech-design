import type { CollapsibleBaseProps, CollapsibleContentBaseProps, CollapsibleTriggerBaseProps } from '@gv-tech/ui-core';
import * as CollapsiblePrimitive from '@rn-primitives/collapsible';
import * as React from 'react';

import { wrapTextChildren } from './lib/render-native';

const Collapsible: typeof CollapsiblePrimitive.Root = CollapsiblePrimitive.Root;

const CollapsibleTrigger = React.forwardRef<
  React.ComponentRef<typeof CollapsiblePrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Trigger>
>(({ children, ...props }, ref) => (
  <CollapsiblePrimitive.Trigger ref={ref} {...props}>
    {wrapTextChildren(children as React.ReactNode)}
  </CollapsiblePrimitive.Trigger>
));
CollapsibleTrigger.displayName = CollapsiblePrimitive.Trigger?.displayName || 'CollapsibleTrigger';

const CollapsibleContent: typeof CollapsiblePrimitive.Content = CollapsiblePrimitive.Content;

export { Collapsible, CollapsibleContent, CollapsibleTrigger };
export type {
  CollapsibleContentBaseProps as CollapsibleContentProps,
  CollapsibleBaseProps as CollapsibleProps,
  CollapsibleTriggerBaseProps as CollapsibleTriggerProps,
};
