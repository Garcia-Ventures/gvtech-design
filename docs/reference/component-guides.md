# Button, Input, Select and Dialog

Start with [React setup](../tutorials/02-first-app-usage.md) or [React Native setup](../how-to/setup-react-native.md). Import components from `@gv-tech/ui-web` or `@gv-tech/ui-native`. In the playground, open the component and choose the platform tab for examples and prop tables.

See these four components together in the [profile settings recipe](../how-to/profile-settings.md).

For native Select and Dialog, mount one `PortalHost` from `@gv-tech/ui-native` inside the root `ThemeProvider`, after the screen content. If the trigger changes state but nothing appears, check the host first.

## Button

[Contract](../../packages/ui-core/src/contracts/button.ts) · [React examples](../../apps/playground-web/src/pages/web/ButtonDocs.tsx) · [Native examples](../../apps/playground-web/src/pages/native/ButtonDocs.tsx)

Both platforms support `variant`, `size` and `disabled`. Use `onClick` on web and `onPress` on native. Give an icon-only action a name with `aria-label` or `accessibilityLabel`. Set `disabled` separately when a pending action must block repeat submissions.

[Web tests](../../packages/ui-web/src/button.test.tsx) cover clicks, variants and sizes. [Native tests](../../packages/ui-native/src/button.test.tsx) check presses, disabled state and accessible names. Check the touch target on device.

## Input

[Contract](../../packages/ui-core/src/contracts/input.ts) · [React examples](../../apps/playground-web/src/pages/web/InputDocs.tsx) · [Native example](../../apps/playground-web/src/pages/native/examples/InputExample.tsx)

Use a string for controlled text. On web, read `event.currentTarget.value` in `onChange` and connect the label with `htmlFor` and `id`. On native, pass the setter to `onChangeText` and provide a visible label and `accessibilityLabel`. Use [editable={false}](../../apps/playground-web/src/pages/native/examples/ReadOnlyInput.tsx) to prevent editing. Use `disabled` when the field is unavailable. On native it prevents editing even with `editable={true}` or `readOnly={false}` and sets the disabled accessibility state. A read-only field can still be available for reading and selection.

[Web tests](../../packages/ui-web/src/input.test.tsx) cover typing, disabled state and refs. [Native tests](../../packages/ui-native/src/input.test.tsx) check text changes, read-only behavior and disabling and re-enabling the field through the shim.

## Select

[Contract](../../packages/ui-core/src/contracts/select.ts) · [React examples](../../apps/playground-web/src/pages/web/SelectDocs.tsx) · [Native example](../../apps/playground-web/src/pages/native/examples/FruitSelect.tsx)

On web, store a string. On native, store `{ value: string, label: string } | undefined` and submit `option?.value`. Each native item still takes a string value. Supply its label explicitly when the children are not plain text. Name the trigger on both platforms.

[Web tests](../../packages/ui-web/src/select.test.tsx) exercise selection. The [native test](../../packages/ui-native/src/select.test.tsx) checks rendering with mocked primitives. Verify selection and the announced label on a device.

## Dialog

[Contract](../../packages/ui-core/src/contracts/dialog.ts) · [React examples](../../apps/playground-web/src/pages/web/DialogDocs.tsx) · [Native example](../../apps/playground-web/src/pages/native/examples/DeliveryInfo.tsx)

Pair `open` with `onOpenChange` for controlled visibility. Give each `asChild` trigger or close control one interactive child. Include `DialogTitle` and `DialogDescription`.

[Web tests](../../packages/ui-web/src/dialog.test.tsx) and [native shim tests](../../packages/ui-native/src/dialog.test.tsx) exercise opening and closing. Check Escape on web. With VoiceOver or TalkBack, verify that focus stays in the open dialog and returns to the trigger on dismissal.
