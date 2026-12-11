---
sidebar_position: 4
---

# Context Menu

A button that opens a menu of actions next to it. The menu flips to stay inside the window.

## Installation

```bash
npx papacore install contextMenu
```

This copies `context-menu.tsx` and `context-menu.stories.tsx` to `src/Datacore/components/shared/`, along with `classMerge` and `classVariants`.

## Basic Usage

```tsx
import { ContextMenu } from '../components/shared/context-menu'

<ContextMenu
  options={[
    { icon: 'pencil', label: 'Rename', action: rename },
    { icon: 'copy', label: 'Duplicate', action: duplicate },
    { type: 'divider' },
    { icon: 'trash', label: 'Delete', action: remove },
  ]}
>
  <dc.Icon icon="ellipsis" />
  Actions
</ContextMenu>
```

The children are the content of the trigger button. Choosing an option runs its `action` and closes the menu. Escape or a click outside also closes it.

## Options

Each option is either an action or a divider:

```ts
type ContextOption =
  | { icon: IconName; label: string; action: () => void }
  | { type: 'divider' }
```

`options` needs at least one option.

## Variants

```tsx
<ContextMenu options={options}>Actions</ContextMenu>

<ContextMenu options={options} variant="plain">
  <dc.Icon icon="ellipsis-vertical" />
</ContextMenu>
```

- `default`: uppercase, bold, accent color.
- `plain`: muted icon or text that highlights on hover, for compact rows.

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `options` | `[ContextOption, ...ContextOption[]]` | - | Menu entries |
| `children` | `ComponentChildren` | - | Content of the trigger button |
| `variant` | `'default' \| 'plain'` | `'default'` | Style of the trigger |
| `className` | `string` | - | Additional classes for the trigger |
