import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { chromium } from 'playwright-core';

const html = fs.readFileSync('out/index.html', 'utf8');
assert.match(html, />Switch theme<\/button>/);
assert.match(html, />Save<\/button>/);
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ colorScheme: 'light' });
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    const root = path.resolve('out');
    const file = path.resolve(root, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (url.origin !== 'http://localhost' || !file.startsWith(root + path.sep) || !fs.existsSync(file))
      return route.abort();
    return route.fulfill({ path: file });
  });
  await page.goto('http://localhost/', { waitUntil: 'networkidle' });
  await page.locator('html.light').waitFor({ timeout: 5000 });
  const styles = () =>
    page.evaluate(() => {
      const probe = document.createElement('div');
      document.body.append(probe);
      const colors = {};
      for (const name of ['background', 'foreground', 'primary', 'primary-foreground']) {
        const token = getComputedStyle(document.documentElement).getPropertyValue('--' + name);
        if (!token.trim()) throw Error('Missing token ' + name);
        probe.style.backgroundColor = 'hsl(' + token + ')';
        colors[name] = getComputedStyle(probe).backgroundColor;
      }
      probe.remove();
      const view = document.defaultView;
      const read = (el) => {
        const computed = view.getComputedStyle(el);
        return [computed.backgroundColor, computed.color];
      };
      return { colors, body: read(document.body), buttons: Array.from(document.querySelectorAll('button'), read) };
    });
  const results = [];
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') {
      await page.getByRole('button', { name: 'Switch theme' }).press('Enter');
      await page.locator('html.dark').waitFor({ timeout: 5000 });
      await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished)));
    }
    const { colors, body, buttons } = await styles();
    assert.deepEqual(body, [colors.background, colors.foreground]);
    assert.equal(buttons.length, 2);
    for (const button of buttons) assert.deepEqual(button, [colors.primary, colors['primary-foreground']]);
    results.push({ body, buttons });
    console.log(mode, body, buttons);
  }
  assert.notDeepEqual(results[0].buttons, results[1].buttons);
  assert.notDeepEqual(results[0].body, results[1].body);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
