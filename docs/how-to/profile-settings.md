# Build a profile settings form

Open **Recipes → Profile settings** in the [web playground](../../apps/playground-web/src/pages/shared/SettingsRecipe.tsx) or **Forms → Profile settings** in the native playground. Both demos simulate saving locally. The web preview also lets you simulate a failure.

## Connect the form

1. Complete [web setup](../tutorials/02-first-app-usage.md) or [native setup](./setup-react-native.md). Native Select and Dialog need one `PortalHost` after the screen content inside `ThemeProvider`.
2. Copy [useSettings.ts](../../apps/native-playground/src/recipes/useSettings.ts) and either [WebSettings.tsx](../../apps/playground-web/src/pages/shared/WebSettings.tsx) or [NativeSettings.tsx](../../apps/native-playground/src/recipes/NativeSettings.tsx) into the same folder. The playground displays these files directly.
3. Import the default component and supply a `save` function. Resolve only after the server accepts the update. Reject on failure so the form retains the draft. The example below assumes your app provides the endpoint.

```tsx
import type { SaveSettings } from './useSettings';
import Settings from './WebSettings';

const save: SaveSettings = async (settings) => {
  const response = await fetch('/api/profile', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
  if (!response.ok) throw new Error('Profile update failed');
};

export default function Profile() {
  return <Settings save={save} />;
}
```

For React Native, import `./NativeSettings` and use your API's absolute URL. Supply authentication through your app's usual request client. Validate both fields on the server.

## Choose the right event

| Interaction                       | React                                        | React Native                                           |
| --------------------------------- | -------------------------------------------- | ------------------------------------------------------ |
| Edit the name                     | `onChange` reads `event.currentTarget.value` | `onChangeText` receives the string                     |
| Control frequency                 | `value` is a string                          | `value` is an option. Pass `option?.value` to the hook |
| Initialize an uncontrolled Select | `defaultValue="weekly"`                      | `defaultValue={{ value: 'weekly', label: 'Weekly' }}`  |
| Confirm the review                | `onClick`                                    | `onPress`                                              |
| Lock the input during a save      | `readOnly`                                   | `editable={false}`                                     |

Keep the frequency controlled when showing it in the confirmation. For a standalone selection, use `defaultValue` without `value`. The hook trims the name, rejects whitespace, and sends only the name and schedule key. Cancel keeps the draft. Confirm closes the dialog and reports the pending result on the form. A pending request blocks another submission.

## Verify the flow

[Web interaction tests](../../apps/playground-web/src/pages/shared/WebSettings.test.tsx) cover keyboard order, accessible names, validation, Escape, focus return, cancellation, failure and retry. Run them with `bunx vitest run apps/playground-web/src/pages/shared/WebSettings.test.tsx --maxWorkers=1`.

For manual native verification, record the device, OS and result for each check.

- Submit a blank name. Check that the error is announced and the keyboard leaves the field visible. Change only the frequency and confirm that the error stays visible until you enter a nonblank name.
- Enter a name, choose Monthly and open the review. Dismiss it with Cancel or Android Back. Check that the draft remains and focus returns to the trigger.
- Confirm once with large text and reduced motion enabled. Check that the controls remain reachable and that VoiceOver or TalkBack announces the result.
