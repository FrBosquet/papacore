---
sidebar_position: 1
---

# useFrontmatterState

Like `useState`, but the value lives in a frontmatter property of a note. The state survives reloads, syncs with the vault and can be edited by hand in the note's properties.

## Installation

```bash
npx papacore install useFrontmatterState
```

This copies `frontmatter.ts` to `src/Datacore/hooks/`, along with the `markdown` utility.

## Basic Usage

```tsx
import { useFrontmatterState } from '../hooks/frontmatter'

export const Music = () => {
  const [mode, setMode] = useFrontmatterState<'song' | 'album'>('mode', 'album')

  return (
    <Button onClick={() => setMode(mode === 'album' ? 'song' : 'album')}>
      {mode}
    </Button>
  )
}
```

`useFrontmatterState` reads and writes the note that renders the view. `useFileFrontmatterState` does the same for any note:

```tsx
import { useFileFrontmatterState } from '../hooks/frontmatter'

const [isDone, setIsDone, isLoading] = useFileFrontmatterState<boolean>(
  'Journal/2026-12-11.md',
  'meditate'
)
```

## Return value

`[value, setValue, isLoading]`:

- `value`: the property's value, or the default value when the property is missing.
- `setValue(value)`: writes the property. It also accepts a function of the current value, like `useState`. It returns a promise that resolves when the file is written.
- `isLoading`: `true` from the moment you call `setValue` until Datacore has indexed the new value. Use it to show a spinner or to keep an optimistic value.

## Default value

Setting the default value, or `undefined`, removes the property from the note instead of writing it. That keeps notes clean: the property only exists when it differs from the default.

## Notes

- Datacore lowercases frontmatter keys, so `'My rating'` and `'my rating'` read the same property. The key is written as you pass it.
- The value updates when the note changes, also when you edit the property by hand.
- If the note does not exist, `setValue` does nothing.
- Luxon dates are written as ISO dates (`2026-12-11`).

## API

```ts
useFrontmatterState<T extends Literal>(key: string, defaultValue?: T)
useFileFrontmatterState<T extends Literal>(path: string, key: string, defaultValue?: T)
// => readonly [T | undefined, (value) => Promise<void>, boolean]
```
