import * as React from 'react';

type PortalSlotProps = {
  children?: React.ReactNode;
};

/**
 * Radix Select and menu portals set asChild. Slot throws unless that child
 * is one element. The React Compiler erases a fragment into a children array,
 * so the portal must receive this component, not a fragment.
 * display:contents keeps the node out of the box tree. An absolute inset-0
 * overlay then covers the viewport instead of the menu.
 */
export const PortalSlot = React.forwardRef<HTMLDivElement, PortalSlotProps>(function PortalSlot({ children }, ref) {
  return React.createElement('div', { ref, style: { display: 'contents' } }, children);
});
