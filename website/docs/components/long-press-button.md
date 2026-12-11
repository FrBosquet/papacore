---
sidebar_position: 10
---

# Long Press Button

An unstyled button with two actions: a click, and a long press that does not also trigger the click.

## Installation

```bash
npx papacore install longPressButton
```

This copies `long-press-button.tsx` and `long-press-button.stories.tsx` to `src/Datacore/components/shared/`, along with the [useLongPress](../hooks/use-long-press.md) hook.

## Basic Usage

```tsx
import { LongPressButton } from '../components/shared/long-press-button'

<LongPressButton
  ariaLabel="Toggle habit"
  className="size-8 rounded-full bg-interactive data-[done=true]:bg-accent"
  dataAttributes={{ 'data-done': String(isDone) }}
  onClick={toggle}
  onLongPress={openLog}
>
  <dc.Icon icon="check" />
</LongPressButton>
```

The button has no styles of its own: style it with `className`. `dataAttributes` is handy to style states with Tailwind's `data-*` variants.

## Behavior

- `onClick` runs when the pointer is released, unless the press lasted longer than `delay`.
- `onLongPress` runs after holding for `delay` milliseconds (500 by default), while the pointer is still down.
- Moving the pointer out of the button cancels the long press.

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `ariaLabel` | `string` | - | Required. Accessible name |
| `onClick` | `() => void \| Promise<void>` | - | Click action |
| `onLongPress` | `() => void \| Promise<void>` | - | Long press action |
| `children` | `ComponentChildren` | - | Button content |
| `className` | `string` | - | Classes |
| `delay` | `number` | `500` | Milliseconds for a long press |
| `disabled` | `boolean` | `false` | Disable the button |
| `dataAttributes` | `Record<string, string>` | - | Extra attributes on the button |
