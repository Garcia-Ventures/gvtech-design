import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';

import { CodeBlock } from '@/components/docs/CodeBlock';
import { PlatformContext } from '@/components/docs/CombinedDocsLayout';
import { ComponentShowcase } from '@/components/docs/ComponentShowcase';

import nativeSource from '../../../../native-playground/src/recipes/NativeSettings.tsx?raw';
import hookSource from '../../../../native-playground/src/recipes/useSettings.ts?raw';
import WebSettings from './WebSettings';
import webSource from './WebSettings.tsx?raw';

export function SettingsRecipe() {
  const native = useContext(PlatformContext) === 'native';
  const [fail, setFail] = useState(false);
  return (
    <>
      <div className="space-y-3">
        <p>
          Start with{' '}
          <Link className="underline" to="/docs/installation">
            platform setup
          </Link>
          . Copy the form and useSettings.ts into the same folder. Pass a save function that resolves on success and
          rejects on failure.
        </p>
        {native && (
          <p>
            Mount one PortalHost inside ThemeProvider after the screen content. Try the example under Forms → Profile
            settings in the native playground.
          </p>
        )}
        <p>
          Try a blank name, then enter a name and change the frequency. Cancel the review to keep editing, or confirm to
          save. The demo simulates a request and stores nothing.
        </p>
      </div>
      <ComponentShowcase
        title={native ? 'NativeSettings.tsx' : 'WebSettings.tsx'}
        description="Only confirmation sends the trimmed name and schedule. A failed save preserves both fields."
        code={native ? nativeSource : webSource}
      >
        {native ? null : (
          <div className="mx-auto grid w-full max-w-sm gap-5">
            <WebSettings
              save={async () => {
                await new Promise((resolve) => setTimeout(resolve, 900));
                if (fail) throw new Error('Simulated failure');
              }}
            />
            <label className="text-muted-foreground flex items-center gap-2 border-t pt-3 text-sm">
              <input type="checkbox" checked={fail} onChange={(event) => setFail(event.currentTarget.checked)} />
              Simulate a failed save
            </label>
          </div>
        )}
      </ComponentShowcase>
      <section className="space-y-3">
        <h3 className="text-xl font-semibold">useSettings.ts</h3>
        <p>
          The shared hook validates the name, keeps the review in sync and prevents duplicate submissions while a save
          is pending.
        </p>
        <CodeBlock code={hookSource} />
      </section>
      <section className="space-y-3">
        <h3 className="text-xl font-semibold">Controlled or uncontrolled?</h3>
        <p>
          Use value when the review must reflect current state. Use defaultValue alone for an initial selection managed
          by the control. Keep the trigger and items from the form above.
        </p>
        <CodeBlock
          code={
            native
              ? '<Select defaultValue={{ value: "weekly", label: "Weekly" }}>\n  {/* Trigger and content */}\n</Select>'
              : '<Select defaultValue="weekly">\n  {/* Trigger and content */}\n</Select>'
          }
        />
        <p>
          Web uses onChange and onClick. Native receives text directly through onChangeText and activates buttons with
          onPress. Native Select returns an option object, so the hook receives option?.value.
        </p>
      </section>
    </>
  );
}
