# Component Registry

> **Last verified:** 2026-12-26 with `bun run check:parity`. Regenerate the shadcn JSON with `bun run build:registry`, then update the marks below. Group notes: [Parity Matrix](./parity-matrix.md).

See [Button, Input, Select and Dialog](./component-guides.md) for platform usage and test coverage, including [disabled and read-only inputs](./component-guides.md#input).

Run `bun run check:contracts` after building ui-core and design-tokens to verify generated assignments and platform types. Test marks below cover colocated tests only.

This document serves as the single source of truth for the implementation status of all components within the GV Tech Design System.

> **Legend:** ✅ Exported implementation | ⏳ Planned, not exported | 🚫 Web-only, not exported | 🟢 Matching `<component>.test.tsx` file (native uses the react-native-web shim) | — No test file. `—` is not a pass. A green mark is not a device pass.

| Component             | Web Implementation | Native Implementation | Web Tests | Native Tests |
| :-------------------- | :----------------: | :-------------------: | :-------: | :----------: |
| **Accordion**         |         ✅         |          ✅           |    🟢     |      🟢      |
| **Alert**             |         ✅         |          ✅           |    🟢     |      🟢      |
| **Alert Dialog**      |         ✅         |          ✅           |    🟢     |      🟢      |
| **Aspect Ratio**      |         ✅         |          ✅           |    🟢     |      🟢      |
| **Attachment**        |         ✅         |          ⏳           |    🟢     |      —       |
| **Avatar**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Badge**             |         ✅         |          ✅           |    🟢     |      🟢      |
| **Breadcrumb**        |         ✅         |          ✅           |     —     |      🟢      |
| **Bubble**            |         ✅         |          ⏳           |    🟢     |      —       |
| **Button**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Button Group**      |         ✅         |          ✅           |     —     |      🟢      |
| **Calendar**          |         ✅         |          ✅           |    🟢     |      🟢      |
| **Card**              |         ✅         |          ✅           |    🟢     |      🟢      |
| **Carousel**          |         ✅         |          ✅           |    🟢     |      🟢      |
| **Chart**             |         ✅         |          🚫           |    🟢     |      —       |
| **Checkbox**          |         ✅         |          ✅           |    🟢     |      🟢      |
| **Collapsible**       |         ✅         |          ✅           |    🟢     |      🟢      |
| **Combobox**          |         ✅         |          ✅           |     —     |      🟢      |
| **Command**           |         ✅         |          🚫           |    🟢     |      —       |
| **Context Menu**      |         ✅         |          ✅           |    🟢     |      🟢      |
| **Dialog**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Direction**         |         ✅         |          ✅           |     —     |      🟢      |
| **Drawer**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Dropdown Menu**     |         ✅         |          ✅           |    🟢     |      🟢      |
| **Empty State**       |         ✅         |          ✅           |     —     |      🟢      |
| **Field**             |         ✅         |          ✅           |     —     |      🟢      |
| **Form**              |         ✅         |          ✅           |    🟢     |      🟢      |
| **Hover Card**        |         ✅         |          ✅           |    🟢     |      🟢      |
| **Input**             |         ✅         |          ✅           |    🟢     |      🟢      |
| **Input Group**       |         ✅         |          ✅           |     —     |      🟢      |
| **Input OTP**         |         ✅         |          ⏳           |     —     |      —       |
| **Item**              |         ✅         |          ✅           |     —     |      🟢      |
| **Kbd**               |         ✅         |          ✅           |     —     |      🟢      |
| **Label**             |         ✅         |          ✅           |    🟢     |      🟢      |
| **Marker**            |         ✅         |          ⏳           |    🟢     |      —       |
| **Message**           |         ✅         |          ⏳           |    🟢     |      —       |
| **Message Scroller**  |         ✅         |          ⏳           |    🟢     |      —       |
| **Menubar**           |         ✅         |          ✅           |    🟢     |      🟢      |
| **Native Select**     |         ✅         |          ⏳           |     —     |      —       |
| **Navigation Menu**   |         ✅         |          ✅           |    🟢     |      🟢      |
| **Pagination**        |         ✅         |          ✅           |    🟢     |      🟢      |
| **Popover**           |         ✅         |          ✅           |    🟢     |      🟢      |
| **Progress**          |         ✅         |          ✅           |    🟢     |      🟢      |
| **Questionnaire**     |         ✅         |          ⏳           |    🟢     |      —       |
| **Radio Group**       |         ✅         |          ✅           |    🟢     |      🟢      |
| **Resizable**         |         ✅         |          🚫           |    🟢     |      —       |
| **Scroll Area**       |         ✅         |          ✅           |    🟢     |      🟢      |
| **Scroll To Top**     |         ✅         |          ✅           |    🟢     |      🟢      |
| **Search**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Select**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Separator**         |         ✅         |          ✅           |    🟢     |      🟢      |
| **Sheet**             |         ✅         |          ✅           |    🟢     |      🟢      |
| **Sidebar**           |         ✅         |          ⏳           |     —     |      —       |
| **Skeleton**          |         ✅         |          ✅           |    🟢     |      🟢      |
| **Slider**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Sonner**            |         ✅         |          🚫           |    🟢     |      —       |
| **Spinner**           |         ✅         |          ✅           |     —     |      🟢      |
| **Support FAB**       |         ✅         |          ✅           |    🟢     |      🟢      |
| **Switch**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Table**             |         ✅         |          ✅           |    🟢     |      🟢      |
| **Table Of Contents** |         ✅         |          ✅           |    🟢     |      🟢      |
| **Tabs**              |         ✅         |          ✅           |    🟢     |      🟢      |
| **Text**              |         ✅         |          ✅           |    🟢     |      🟢      |
| **Textarea**          |         ✅         |          ✅           |    🟢     |      🟢      |
| **Theme Provider**    |         ✅         |          ✅           |    🟢     |      —       |
| **Theme Toggle**      |         ✅         |          ✅           |    🟢     |      🟢      |
| **Toast**             |         ✅         |          ✅           |    🟢     |      🟢      |
| **Toaster**           |         ✅         |          ✅           |     —     |      —       |
| **Toggle**            |         ✅         |          ✅           |    🟢     |      🟢      |
| **Toggle Group**      |         ✅         |          ✅           |    🟢     |      🟢      |
| **Tooltip**           |         ✅         |          ✅           |     —     |      🟢      |

### Native Dialog

The native package exports `PortalHost` for use at the app root. Dialog content appears at this host. See the [native setup](../how-to/setup-react-native.md#6-render).

### Theme Toggle

Both packages export Theme Toggle. The native registry excludes it because it uses the app theme provider and native menu primitives. Follow the [native package setup](../how-to/setup-react-native.md).

### Toast duration

Toast closes after 5 seconds by default. Set `duration` in milliseconds or use `Infinity` for manual dismissal. Controlled toasts must apply the value from `onOpenChange`.
