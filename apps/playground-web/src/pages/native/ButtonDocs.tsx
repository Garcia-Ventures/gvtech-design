import { buttonSizeValues, buttonVariantValues } from '@gv-tech/ui-core';

import { ComponentGuide } from '@/components/docs/ComponentGuide';
import { ComponentShowcase } from '@/components/docs/ComponentShowcase';
import { PropsTable } from '@/components/docs/PropsTable';
import { buttonSizeLabel, buttonSizeType, buttonVariantType, isIconButtonSize } from '@/lib/button-contract-docs';

const sizeExample = buttonSizeValues
  .map((size) =>
    isIconButtonSize(size)
      ? `      <Button size="${size}" accessibilityLabel="${buttonSizeLabel(size)}"><ChevronRight size={16} /></Button>`
      : `      <Button size="${size}"><Text>${buttonSizeLabel(size)}</Text></Button>`,
  )
  .join('\n');

export function ButtonDocs() {
  return (
    <>
      <ComponentGuide
        platform="native"
        imports="Button"
        usage={
          'Use onPress for activation. Set disabled to prevent repeated presses while saving. Busy state alone keeps the action available.'
        }
        accessibility={
          'Give icon buttons an accessibilityLabel describing the action. Verify the touch target on a device.'
        }
      />
      <ComponentShowcase
        title="Variants"
        description="Buttons come in 6 different variants on Native."
        code={`import { Button, Text } from "@gv-tech/ui-native";

export function ButtonVariants() {
  return (
    <>
      <Button variant="default"><Text className="text-white">Default</Text></Button>
      <Button variant="secondary"><Text>Secondary</Text></Button>
      <Button variant="destructive"><Text className="text-white">Destructive</Text></Button>
      <Button variant="outline"><Text>Outline</Text></Button>
      <Button variant="ghost"><Text>Ghost</Text></Button>
      <Button variant="link"><Text>Link</Text></Button>
    </>
  );
}`}
      />

      <ComponentShowcase
        title="Sizes"
        description="Every size declared on the shared button contract."
        code={`import { Button, Text } from "@gv-tech/ui-native";
import { ChevronRight } from "lucide-react-native";

export function ButtonSizes() {
  return (
    <>
${sizeExample}
    </>
  );
}`}
      />

      <ComponentShowcase
        title="Busy and named icon buttons"
        description="xs and icon-xs stay a 28px glyph. The press area grows to 44px. A busy button keeps its label. An icon-only button needs accessibilityLabel."
        code={`import { Button, Text } from "@gv-tech/ui-native";
import { X } from "lucide-react-native";

export function ButtonStates() {
  return (
    <>
      <Button accessibilityState={{ busy: true }} onPress={() => {}}>
        <Text>Saving</Text>
      </Button>
      <Button size="icon-xs" accessibilityLabel="Close" onPress={() => {}}>
        <X size={16} />
      </Button>
    </>
  );
}`}
      />

      <p className="text-muted-foreground text-sm">
        Set <code className="bg-muted rounded px-1">accessibilityState.busy</code> while the label stays visible. Use{' '}
        <code className="bg-muted rounded px-1">disabled</code> only when the action itself is unavailable. The{' '}
        <code className="bg-muted rounded px-1">xs</code> and <code className="bg-muted rounded px-1">icon-xs</code>{' '}
        sizes use one hit-slop helper so the 28px box still meets a 44px touch target.
      </p>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Props</h3>
        <PropsTable
          props={[
            {
              name: 'variant',
              type: buttonVariantType,
              defaultValue: '"default"',
              description: `The visual style of the button. Values: ${buttonVariantValues.join(', ')}.`,
            },
            {
              name: 'size',
              type: buttonSizeType,
              defaultValue: '"default"',
              description: `The size of the button. Values: ${buttonSizeValues.join(', ')}.`,
            },
            {
              name: 'onPress',
              type: '() => void',
              description: 'Native press event handler.',
            },
            {
              name: 'disabled',
              type: 'boolean',
              defaultValue: 'false',
              description: 'Whether the button is disabled.',
            },
            {
              name: 'className',
              type: 'string',
              description: 'NativeWind classes for the container.',
            },
            {
              name: 'accessibilityLabel',
              type: 'string',
              description: 'Name for an icon-only button. Visible text does not need it.',
            },
            {
              name: 'accessibilityState',
              type: '{ disabled?: boolean; busy?: boolean }',
              description: 'Set busy while a label stays on screen. Disabled means the action is unavailable.',
            },
          ]}
        />
      </div>
    </>
  );
}
