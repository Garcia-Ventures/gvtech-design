'use client';

import { Button, useTheme } from '@gv-tech/ui-web';
import { Button as SubButton } from '@gv-tech/ui-web/button';

export default function Page() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <main>
      <Button onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>Switch theme</Button>
      <SubButton>Save</SubButton>
    </main>
  );
}
