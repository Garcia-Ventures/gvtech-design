import { Alert, AlertDescription, AlertTitle, Tabs, TabsContent, TabsList, TabsTrigger } from '@gv-tech/ui-web';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import type { ReactNode } from 'react';

import { CodeBlock } from '@/components/docs/CodeBlock';
import { usePackageManager, type PackageManager } from '@/hooks/usePackageManager';

import babelConfig from '../../../../../scripts/fixtures/expo/babel.config.js?raw';
// oxlint-disable-next-line import/default -- Vite exports the raw entry file as a string.
import entry from '../../../../../scripts/fixtures/expo/index.js?raw';
import metroConfig from '../../../../../scripts/fixtures/expo/metro.config.js?raw';
import types from '../../../../../scripts/fixtures/expo/nativewind-env.d.ts?raw';
import postcss from '../../../../../scripts/fixtures/expo/postcss.config.mjs?raw';
import appSample from '../../../../../scripts/fixtures/expo/src/App.tsx?raw';
import dialogSample from '../../../../../scripts/fixtures/expo/src/DialogExample.tsx?raw';

import globalCss from '../../../../../scripts/fixtures/expo/src/global.css?raw';

const installCommands: Record<PackageManager, string> = {
  npm: `npm install @gv-tech/ui-native @gv-tech/design-tokens nativewind@5.0.0-rc.1 react-native-css@3.1.0-rc.1 tailwindcss@4 @tailwindcss/postcss@4 postcss
npx expo install expo-system-ui react-native-reanimated react-native-svg react-native-worklets lucide-react-native`,
  bun: `bun add @gv-tech/ui-native @gv-tech/design-tokens nativewind@5.0.0-rc.1 react-native-css@3.1.0-rc.1 tailwindcss@4 @tailwindcss/postcss@4 postcss
bunx expo install expo-system-ui react-native-reanimated react-native-svg react-native-worklets lucide-react-native`,
  pnpm: `pnpm add @gv-tech/ui-native @gv-tech/design-tokens nativewind@5.0.0-rc.1 react-native-css@3.1.0-rc.1 tailwindcss@4 @tailwindcss/postcss@4 postcss
pnpm exec expo install expo-system-ui react-native-reanimated react-native-svg react-native-worklets lucide-react-native`,
  yarn: `yarn add @gv-tech/ui-native @gv-tech/design-tokens nativewind@5.0.0-rc.1 react-native-css@3.1.0-rc.1 tailwindcss@4 @tailwindcss/postcss@4 postcss
yarn expo install expo-system-ui react-native-reanimated react-native-svg react-native-worklets lucide-react-native`,
  'yarn-classic': `yarn add @gv-tech/ui-native @gv-tech/design-tokens nativewind@5.0.0-rc.1 react-native-css@3.1.0-rc.1 tailwindcss@4 @tailwindcss/postcss@4 postcss
yarn expo install expo-system-ui react-native-reanimated react-native-svg react-native-worklets lucide-react-native`,
};

export function NativeInstallationDocs() {
  const { packageManager, setPackageManager } = usePackageManager();

  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">React Native Installation</h2>
          <p className="text-muted-foreground text-lg">
            Install <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">@gv-tech/ui-native</code> in an
            Expo app so a Button paints with GV semantic tokens in light and dark. These steps match{' '}
            <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-sm">docs/how-to/setup-react-native.md</code>.
          </p>
        </div>
        <div className="bg-muted/30 rounded-xl border p-4">
          <h3 className="text-muted-foreground mb-3 text-sm font-semibold tracking-wider uppercase">Setup Checklist</h3>
          <div className="grid gap-2 text-sm sm:grid-cols-2">
            {[
              'Install the package, NativeWind, and Expo modules',
              'Import generated native.css',
              'Pass inlineVariables into Metro',
              'Add the worklets Babel plugin',
              'Add nativewind-env.d.ts',
              'Mount ThemeProvider and PortalHost',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <Step n="1" title="Install">
          Pin NativeWind <code className="bg-muted rounded px-1">5.0.0-rc.1</code> and{' '}
          <code className="bg-muted rounded px-1">react-native-css@3.1.0-rc.1</code>.{' '}
          <code className="bg-muted rounded px-1">expo install</code> picks the SDK build of Reanimated, SVG, and
          worklets. Reanimated 4 uses <code className="bg-muted rounded px-1">react-native-worklets/plugin</code>.
        </Step>
        <Tabs value={packageManager} onValueChange={(value) => setPackageManager(value as PackageManager)}>
          <TabsList>
            <TabsTrigger value="npm">npm</TabsTrigger>
            <TabsTrigger value="bun">bun</TabsTrigger>
            <TabsTrigger value="pnpm">pnpm</TabsTrigger>
            <TabsTrigger value="yarn">Yarn</TabsTrigger>
            <TabsTrigger value="yarn-classic">Yarn Classic</TabsTrigger>
          </TabsList>
          {(Object.keys(installCommands) as PackageManager[]).map((manager) => (
            <TabsContent key={manager} value={manager} className="mt-4">
              <CodeBlock code={installCommands[manager]} language="bash" />
            </TabsContent>
          ))}
        </Tabs>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Pin lightningcss to 1.30.1</AlertTitle>
          <AlertDescription>
            Overrides in the design-system repository do not apply to your app. Add both fields, then reinstall.
          </AlertDescription>
        </Alert>
        <CodeBlock
          language="json"
          code={`{
  "overrides": { "lightningcss": "1.30.1" },
  "resolutions": { "lightningcss": "1.30.1" }
}`}
        />
      </section>

      <section className="space-y-4">
        <Step n="2" title="Global CSS">
          <code className="bg-muted rounded px-1">native.css</code> is generated from the token source. Light values sit
          on <code className="bg-muted rounded px-1">:root</code>. Dark values sit in{' '}
          <code className="bg-muted rounded px-1">prefers-color-scheme</code>. NativeWind v5 does not use a{' '}
          <code className="bg-muted rounded px-1">.dark</code> class. Do not import the web{' '}
          <code className="bg-muted rounded px-1">theme.css</code> sheet, and do not paste HSL channels by hand.
        </Step>
        <p className="text-muted-foreground text-sm">
          Create <code>postcss.config.mjs</code> at the app root so Tailwind compiles the utilities.
        </p>
        <CodeBlock language="javascript" code={postcss} />
        <p>
          Save these imports in <code>src/global.css</code>.
        </p>
        <CodeBlock language="css" code={globalCss} />
        <p className="text-muted-foreground text-sm">
          <code className="bg-muted rounded px-1">@source</code> must see the package source. Metro loads the{' '}
          <code className="bg-muted rounded px-1">react-native</code> export, which is{' '}
          <code className="bg-muted rounded px-1">src/index.ts</code>, not{' '}
          <code className="bg-muted rounded px-1">dist</code>. Import the CSS from the app entry:{' '}
          <code className="bg-muted rounded px-1">import './global.css'</code>.
        </p>
      </section>

      <section className="space-y-4">
        <Step n="3" title="Metro (metro.config.js)">
          <code className="bg-muted rounded px-1">inlineVariables.exclude</code> lists every color token. Without it,
          NativeWind bakes the light color into <code className="bg-muted rounded px-1">bg-primary</code> and the dark
          media query never applies. Set <code className="bg-muted rounded px-1">userInterfaceStyle</code> to{' '}
          <code className="bg-muted rounded px-1">automatic</code> in{' '}
          <code className="bg-muted rounded px-1">app.json</code>.
        </Step>
        <CodeBlock language="javascript" code={metroConfig} />
      </section>

      <section className="space-y-4">
        <Step n="4" title="Babel (babel.config.js) and TypeScript">
          The worklets plugin stays last. A new Expo SDK 58 app does not need{' '}
          <code className="bg-muted rounded px-1">@babel/plugin-proposal-export-namespace-from</code>.
        </Step>
        <CodeBlock language="javascript" code={babelConfig} />
        <CodeBlock language="typescript" code={types} />
        <p className="text-muted-foreground text-sm">
          Save that file as <code className="bg-muted rounded px-1">nativewind-env.d.ts</code> and include it from{' '}
          <code className="bg-muted rounded px-1">tsconfig.json</code>.
        </p>
      </section>

      <section className="space-y-4">
        <Step n="5" title="Render">
          <code className="bg-muted rounded px-1">ThemeProvider</code> calls{' '}
          <code className="bg-muted rounded px-1">Appearance.setColorScheme</code>, which is what the dark media query
          hears. Mount one <code>PortalHost</code> after screen content inside the provider for dialogs. Screen roots
          use <code className="bg-muted rounded px-1">flex-1</code>. Button wraps a plain label in Text and applies its
          foreground color. Press handlers are <code className="bg-muted rounded px-1">onPress</code>.
        </Step>
        <p>
          Save both files under <code>src</code>. The button switches the theme explicitly. Use{' '}
          <code>value="system"</code> to follow device settings.
        </p>
        <h4 className="font-medium">src/DialogExample.tsx</h4>
        <CodeBlock language="tsx" code={dialogSample} />
        <h4 className="font-medium">src/App.tsx</h4>
        <CodeBlock language="tsx" code={appSample} />
        <p>
          For a plain Expo app with <code>main</code> set to <code>index.js</code>, register the root below. With Expo
          Router, keep the router entry and put the provider, CSS import and host in the root layout around your routes.
        </p>
        <CodeBlock language="javascript" code={entry} />
        <Step n="6" title="Verify the setup">
          Press Switch theme. The label and colors should change together. Open the dialog and press Done to return to
          the screen.
        </Step>
        <ul className="list-disc space-y-2 pl-5 text-sm">
          <li>Missing styles? Check the path from src/global.css to the installed ui-native/src folder.</li>
          <li>
            Label changes but colors stay light? Check inlineVariables in metro.config.js and restart Metro after
            editing the config.
          </li>
          <li>
            Dialog stays hidden? Check that PortalHost is inside ThemeProvider after the screen content and imported
            from the same ui-native package.
          </li>
        </ul>
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Copying source is not the install</AlertTitle>
          <AlertDescription>
            The shadcn URL for this package copies component files. It does not configure Metro, Babel, NativeWind, or
            tokens. Use the published package and the steps above.
          </AlertDescription>
        </Alert>
      </section>
    </div>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="bg-primary text-primary-foreground flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold">
          {n}
        </span>
        <h3 className="text-xl font-bold tracking-tight">{title}</h3>
      </div>
      <p className="text-muted-foreground">{children}</p>
    </div>
  );
}
