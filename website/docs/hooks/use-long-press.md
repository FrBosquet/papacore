---
sidebar_position: 4
---

# useLongPress

Detect a long press on any element. [Link](../components/link.md) and [Long Press Button](../components/long-press-button.md) are built on it.

## Installation

```bash
npx papacore install useLongPress
```

This copies `use-long-press.ts` to `src/Datacore/hooks/`.

## Basic Usage

```tsx
import { useLongPress } from '../hooks/use-long-press'

export const Card = ({ onOpen, onEdit }) => {
  const { handlePointerDown, handlePointerUp, handlePointerLeave, consumeLongPress } =
    useLongPress<HTMLDivElement>({ onLongPress: onEdit })

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      onClick={() => {
        // The click that ends a long press should not also open the card
        if (consumeLongPress()) return
        onOpen()
      }}
    >
      ...
    </div>
  )
}
```

Spread the three pointer handlers on the element. In the click handler, `consumeLongPress()` returns `true` once when the click ended a long press, so you can skip the regular action.

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `onLongPress` | `() => void \| Promise<void>` | - | Runs after holding for `delay`. Without it the hook does nothing |
| `delay` | `number` | `500` | Milliseconds the pointer must stay down |

Moving the pointer out of the element, or releasing it early, cancels the long press.
