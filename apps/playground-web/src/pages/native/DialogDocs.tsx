import { ComponentGuide } from '@/components/docs/ComponentGuide';
import { ComponentShowcase } from '@/components/docs/ComponentShowcase';
import { PropsTable } from '@/components/docs/PropsTable';

import deliveryInfoCode from './examples/DeliveryInfo.tsx?raw';

export function DialogDocs() {
  return (
    <>
      <ComponentGuide
        platform="native"
        imports="Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger"
        usage={
          'Give each asChild trigger or close control one pressable child. Use open and onOpenChange for a controlled dialog.'
        }
        accessibility={
          'Include a title and description. On device, check that focus stays inside the dialog and returns to the trigger after dismissal.'
        }
        overlay
      />
      <ComponentShowcase
        title="Dismiss a dialog"
        description="Use the same Button component for opening and closing."
        code={deliveryInfoCode}
      />

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Props</h3>
        <p className="text-muted-foreground text-sm">
          The Dialog component for Native is built on top of <code>@rn-primitives/dialog</code>.
        </p>
        <h4 className="mt-6 text-lg font-medium">Dialog (Root)</h4>
        <PropsTable
          props={[
            {
              name: 'open',
              type: 'boolean',
              description: 'The controlled open state of the dialog.',
            },
            {
              name: 'onOpenChange',
              type: '(open: boolean) => void',
              description: 'Event handler called when the open state changes.',
            },
          ]}
        />

        <h4 className="mt-6 text-lg font-medium">DialogContent</h4>
        <PropsTable
          props={[
            {
              name: 'portalHost',
              type: 'string',
              description: 'Optional portal host to render into.',
            },
          ]}
        />
      </div>
    </>
  );
}
