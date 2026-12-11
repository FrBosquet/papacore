---
sidebar_position: 2
---

# Dialog

A modal dialog built on the native `<dialog>` element, with its own trigger button and a `useDialog` hook to open and close it from code.

## Installation

```bash
npx papacore install dialog
```

This copies `dialog.tsx` and `dialog.stories.tsx` to `src/Datacore/components/shared/`, along with `button`, `classMerge` and `classVariants`.

## Basic Usage

```tsx
import { Dialog, useDialog } from '../components/shared/dialog'

export const MyView = () => {
  const dialog = useDialog()

  return (
    <Dialog title="Settings" icon="settings" dialogRef={dialog.ref}>
      <p>Dialog content</p>
    </Dialog>
  )
}
```

The dialog renders a trigger button. It closes when you press Escape, click the close button in the header or click outside the panel. Dragging a text selection out of the panel does not close it.

## Opening from code

`useDialog` returns the `ref` to pass to the dialog and two functions:

```tsx
const dialog = useDialog()

dialog.open()
dialog.close()
```

Pass `hideTrigger` to remove the trigger button and open the dialog only from code:

```tsx
<Button onClick={() => dialog.open()}>Edit</Button>

<Dialog title="Edit" dialogRef={dialog.ref} hideTrigger>
  <EditForm onSaved={dialog.close} />
</Dialog>
```

`useDialog(true)` opens the dialog as soon as it mounts.

## Customizing the trigger

`triggerProps` accepts any [Button](./button.md) prop except `onClick`:

```tsx
<Dialog
  title="Confirmation"
  dialogRef={dialog.ref}
  triggerProps={{ variant: 'warning', label: 'Delete', icon: 'trash' }}
>
  ...
</Dialog>
```

If the trigger has an icon and no `label`, it shows only the icon. Otherwise it shows `label`, then `title`, then "Open Dialog".

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `dialogRef` | `RefObject<HTMLDialogElement>` | - | Required. The `ref` from `useDialog` |
| `children` | `ComponentChildren` | - | Dialog content |
| `title` | `string` | - | Header title |
| `icon` | `IconName` | - | Header icon |
| `className` | `string` | - | Classes for the panel |
| `wrapperClassName` | `string` | - | Classes for the `<dialog>` element |
| `triggerProps` | `Partial<ButtonProps>` | - | Props for the trigger button |
| `hideTrigger` | `boolean` | `false` | Do not render the trigger button |
| `onOpen` | `() => void` | - | Called when the trigger opens the dialog |

The header with the close button is only shown when the dialog has a `title` or an `icon`.

## Theming

The panel uses `bg-surface`, `text-fg` and `border-border`, and the header uses `text-accent`. The backdrop uses Obsidian's `--background-modifier-cover`. See [Theme Colors](../guides/theme-colors.md).
