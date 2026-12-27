import { ComponentGuide } from '@/components/docs/ComponentGuide';
import { ComponentShowcase } from '@/components/docs/ComponentShowcase';
import { PropsTable } from '@/components/docs/PropsTable';

import fruitSelectCode from './examples/FruitSelect.tsx?raw';

export function SelectDocs() {
  return (
    <>
      <ComponentGuide
        platform="native"
        imports="Select, SelectContent, SelectItem, SelectTrigger, SelectValue"
        usage={
          'Store the whole option or undefined. Read option?.value to submit a string. Give each item an explicit label when its children are not plain text.'
        }
        accessibility={
          'Name the trigger with accessibilityLabel and check that a screen reader announces the selected option.'
        }
        overlay
      />
      <ComponentShowcase
        title="Controlled selection"
        description="Keep the label and value together when the selection changes."
        code={fruitSelectCode}
      />

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Props</h3>
        <p className="text-muted-foreground text-sm">
          The Select component for Native is built on top of <code>@rn-primitives/select</code>.
        </p>

        <h4 className="mt-6 text-lg font-medium">Select (Root)</h4>
        <PropsTable
          props={[
            {
              name: 'value',
              type: '{ value: string; label: string } | undefined',
              description: 'The controlled value of the select.',
            },
            {
              name: 'onValueChange',
              type: '(option: { value: string; label: string } | undefined) => void',
              description: 'Event handler called when the value changes.',
            },
            {
              name: 'onOpenChange',
              type: '(open: boolean) => void',
              description: 'Reports when the menu opens or closes.',
            },
          ]}
        />

        <h4 className="mt-6 text-lg font-medium">SelectItem</h4>
        <PropsTable
          props={[
            {
              name: 'value',
              type: 'string',
              required: true,
              description: 'The value for the item.',
            },
            {
              name: 'label',
              type: 'string',
              description: 'The label to display (defaults to string children).',
            },
          ]}
        />
      </div>
    </>
  );
}
