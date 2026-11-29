import * as React from 'react';

type PortalSlotProps = {
  children?: React.ReactNode;
};

/**
 * Native portals accept several children. Web uses portal-slot.web.tsx.
 * Callers pass this component as the portal's one child.
 */
export const PortalSlot = React.forwardRef<unknown, PortalSlotProps>(function PortalSlot({ children }, _ref) {
  return children;
});
