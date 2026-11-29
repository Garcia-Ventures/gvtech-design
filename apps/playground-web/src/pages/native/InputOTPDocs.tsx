import { ComponentShowcase } from '@/components/docs/ComponentShowcase';

export function InputOTPDocs() {
  return (
    <ComponentShowcase
      title="Planned"
      description="Input OTP is not exported from @gv-tech/ui-native."
      code={`// Use Input for a one-time code until a native OTP control exists.
// import { Input } from '@gv-tech/ui-native';`}
    >
      <p className="text-muted-foreground text-sm">
        The previous export rendered a “Not Implemented” label. Importing InputOTP from the package now fails.
      </p>
    </ComponentShowcase>
  );
}
