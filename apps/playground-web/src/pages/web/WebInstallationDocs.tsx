import { Tabs, TabsContent, TabsList, TabsTrigger } from '@gv-tech/ui-web';

import { CodeBlock } from '@/components/docs/CodeBlock';
import { usePackageManager, type PackageManager } from '@/hooks/usePackageManager';

import layout from '../../../../../scripts/fixtures/next/app/layout.jsx?raw';

import globals from '../../../../../scripts/fixtures/next/app/globals.css?raw';

export function WebInstallationDocs() {
  const { packageManager, setPackageManager } = usePackageManager();

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">Installation</h2>
          <p className="text-muted-foreground">
            Install the web-optimized package and design tokens for React and Tailwind CSS.
          </p>
        </div>
        <Tabs value={packageManager} onValueChange={(v) => setPackageManager(v as PackageManager)}>
          <TabsList>
            <TabsTrigger value="npm">npm</TabsTrigger>
            <TabsTrigger value="bun">bun</TabsTrigger>
            <TabsTrigger value="pnpm">pnpm</TabsTrigger>
            <TabsTrigger value="yarn">Yarn</TabsTrigger>
            <TabsTrigger value="yarn-classic">Yarn Classic</TabsTrigger>
          </TabsList>
          <TabsContent value="npm" className="mt-4">
            <CodeBlock code="npm install @gv-tech/ui-web @gv-tech/design-tokens next-themes" language="bash" />
          </TabsContent>
          <TabsContent value="bun" className="mt-4">
            <CodeBlock code="bun add @gv-tech/ui-web @gv-tech/design-tokens next-themes" language="bash" />
          </TabsContent>
          <TabsContent value="pnpm" className="mt-4">
            <CodeBlock code="pnpm add @gv-tech/ui-web @gv-tech/design-tokens next-themes" language="bash" />
          </TabsContent>
          <TabsContent value="yarn" className="mt-4">
            <CodeBlock code="yarn add @gv-tech/ui-web @gv-tech/design-tokens next-themes" language="bash" />
          </TabsContent>
          <TabsContent value="yarn-classic" className="mt-4">
            <CodeBlock code="yarn add @gv-tech/ui-web @gv-tech/design-tokens next-themes" language="bash" />
          </TabsContent>
        </Tabs>
      </section>

      <section className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">Adding Components via Shadcn CLI</h2>
          <p className="text-muted-foreground">
            If you don't want to install the entire library and prefer to own the source code, you can use the shadcn
            CLI to pull individual components directly from our GitHub registry.
          </p>
        </div>
        <CodeBlock
          code='npx shadcn@latest add "https://github.com/Garcia-Ventures/gvtech-design/tree/main/packages/ui-web"'
          language="bash"
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Configure Tailwind CSS</h2>
        <p className="text-muted-foreground">
          Use the React and React DOM versions supplied by your app (18 or later). The theme provider uses{' '}
          <code>next-themes</code>.
        </p>
        <Tabs defaultValue="v4">
          <TabsList>
            <TabsTrigger value="v4">Tailwind v4.0 (CSS-first)</TabsTrigger>
            <TabsTrigger value="v3">Tailwind v3.0 (JS Config)</TabsTrigger>
          </TabsList>

          <TabsContent value="v4" className="mt-4 space-y-4">
            <p className="text-muted-foreground text-sm">
              In <code>app/globals.css</code>, import tokens before Tailwind and scan the installed components. Adjust
              the <code>@source</code> path relative to your stylesheet. For <code>src/app/globals.css</code>, start
              with <code>../../node_modules</code>. The dark variant follows the theme class on the HTML element.
            </p>
            <CodeBlock language="css" code={globals} />
          </TabsContent>

          <TabsContent value="v3" className="mt-4 space-y-4">
            <p className="text-muted-foreground text-sm">
              For Tailwind v3, import the configuration preset directly into your{' '}
              <code className="bg-muted rounded px-1">tailwind.config.js</code>:
            </p>
            <CodeBlock
              language="javascript"
              code={`const { preset } = require("@gv-tech/design-tokens");

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [preset],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@gv-tech/ui-web/dist/**/*.mjs",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};`}
            />
          </TabsContent>
        </Tabs>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Next.js App Router</h2>
        <p className="text-muted-foreground">
          Import the stylesheet and wrap your pages in <code>ThemeProvider</code> in <code>app/layout.jsx</code>.
        </p>
        <CodeBlock code={layout} language="jsx" />
      </section>
    </div>
  );
}
