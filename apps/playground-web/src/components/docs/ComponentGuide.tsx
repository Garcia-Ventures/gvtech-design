import { Link } from 'react-router-dom';

interface ComponentGuideProps {
  platform: 'web' | 'native';
  imports: string;
  usage: string;
  accessibility: string;
  overlay?: boolean;
}

export function ComponentGuide({ platform, imports, usage, accessibility, overlay }: ComponentGuideProps) {
  const native = platform === 'native';
  return (
    <section aria-label="Component guide" className="space-y-3 text-sm">
      <p>
        <Link className="underline" to="/docs/installation">
          Set up {native ? 'React Native' : 'React'}
        </Link>
        {native ? ' with NativeWind and ThemeProvider.' : ' with the token stylesheet and Tailwind.'}
        {native && overlay && (
          <>
            {' '}
            Mount one <code>PortalHost</code> from <code>@gv-tech/ui-native</code> inside the root{' '}
            <code>ThemeProvider</code> after the screen content. Without it the overlay can stay invisible.
          </>
        )}
      </p>
      <pre className="bg-muted overflow-x-auto rounded-md p-3">
        <code>{`import { ${imports} } from '@gv-tech/ui-${platform}';`}</code>
      </pre>
      <dl className="grid gap-2 sm:grid-cols-[auto_1fr] sm:gap-x-4">
        <dt className="font-medium">Usage</dt>
        <dd>{usage}</dd>
        <dt className="font-medium">Accessibility</dt>
        <dd>{accessibility}</dd>
      </dl>
    </section>
  );
}
