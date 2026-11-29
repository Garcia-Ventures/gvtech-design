import { ComponentShowcase } from '@/components/docs/ComponentShowcase';

export function NativeSelectDocs() {
  return (
    <ComponentShowcase
      title="Planned"
      description="Native Select is not exported from @gv-tech/ui-native."
      code={`// Use Select. The HTML select shim rendered “Select Not Implemented”.
// import { Select, SelectTrigger, SelectValue } from '@gv-tech/ui-native';`}
    >
      <p className="text-muted-foreground text-sm">
        Select is the native list control. NativeSelect stays unexported until a platform picker is real.
      </p>
    </ComponentShowcase>
  );
}
