# @gv-tech/ui-web

Web-based implementations of the GV Tech design system components, built on top of Radix UI and Tailwind CSS.

## Installation

```bash
bun add @gv-tech/ui-web @gv-tech/design-tokens next-themes
```

In a Tailwind v4 app, add the following to `app/globals.css`. Adjust the scan path relative to your stylesheet.

```css
@import '@gv-tech/design-tokens/theme.css';
@import 'tailwindcss';
@source '../node_modules/@gv-tech/ui-web/dist/**/*.mjs';
@custom-variant dark (&:where(.dark, .dark *));
```

## Features

- **Accessible**: Powered by Radix UI primitives for world-class accessibility (WAI-ARIA).
- **Responsive**: Mobile-friendly components that look great on all screen sizes.
- **Themable**: Full support for light and dark modes via `@gv-tech/design-tokens`.

---

This is a sub-package of the [GV Tech Design System](https://github.com/Garcia-Ventures/gvtech-design).
