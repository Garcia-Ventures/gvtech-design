import { ComponentShowcase } from '@/components/docs/ComponentShowcase';

export function SidebarDocs() {
  return (
    <ComponentShowcase
      title="Planned"
      description="Sidebar is not exported from @gv-tech/ui-native."
      code={`// Sidebar stays out of the package until the native behavior is real.
// Use a fixed layout, or Drawer for an edge panel.
// The contract remains in @gv-tech/ui-core.`}
    >
      <p className="text-muted-foreground text-sm">
        The previous export rendered a “Not Implemented” label. Importing Sidebar from the package now fails.
      </p>
    </ComponentShowcase>
  );
}
