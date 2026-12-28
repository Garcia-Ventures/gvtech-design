import { ComponentGuide } from '@/components/docs/ComponentGuide';
import { ComponentShowcase } from '@/components/docs/ComponentShowcase';
import { PropsTable } from '@/components/docs/PropsTable';

import inputExampleCode from './examples/InputExample.tsx?raw';
import readOnlyInputCode from './examples/ReadOnlyInput.tsx?raw';

export function InputDocs() {
  return (
    <>
      <ComponentGuide
        platform="native"
        imports="Input"
        usage={
          'onChangeText receives the string directly. Use editable={false} to prevent edits. Use disabled to block editing and mark the field unavailable to assistive technology.'
        }
        accessibility={
          'Keep a visible label and give the field an accessibilityLabel. A placeholder disappears while typing.'
        }
      />
      <ComponentShowcase title="Default" description="A default text input for Native." code={inputExampleCode} />

      <ComponentShowcase
        title="Read only"
        description="Display an existing value without accepting edits."
        code={readOnlyInputCode}
      />

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Props</h3>
        <p className="text-muted-foreground text-sm">
          The Input component for Native wraps the standard <code>TextInput</code> from React Native.
        </p>
        <PropsTable
          props={[
            {
              name: 'onChangeText',
              type: '(text: string) => void',
              description: 'Event handler called when the text changes.',
            },
            {
              name: 'value',
              type: 'string',
              description: 'The value of the input.',
            },
            {
              name: 'placeholder',
              type: 'string',
              description: 'The placeholder text.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              description: 'Prevents editing even when editable is true or readOnly is false.',
            },
            {
              name: 'editable',
              type: 'boolean',
              description: 'Set to false to prevent editing.',
            },
            {
              name: 'className',
              type: 'string',
              description: 'NativeWind classes.',
            },
          ]}
        />
      </div>
    </>
  );
}
