---
sidebar_position: 3
---

# useDebouncedState and useDebouncedValue

Two hooks to wait until something stops changing before reacting to it, for example before running a query while the user types.

## Installation

```bash
npx papacore install debounce
```

This copies `debounce.ts` to `src/Datacore/hooks/`.

## useDebouncedState

Like `useState`, but the setter waits until it has not been called for `delay` milliseconds (175 by default) before updating the state:

```tsx
import { useDebouncedState } from '../hooks/debounce'

export const Search = () => {
  const pages = dc.useQuery('@page')
  const [query, setQuery] = useDebouncedState('')
  const results = pages.filter((page) => page.$name.includes(query))

  return <input onInput={(e) => setQuery(e.currentTarget.value)} />
}
```

Typing fast only updates `query`, and filters the pages, once. Since the state lags behind the input, leave the input uncontrolled (no `value` prop).

## useDebouncedValue

Returns a value once it has stopped changing for `delay` milliseconds (600 by default). Use it when the value comes from somewhere else, like props or another hook:

```tsx
import { useDebouncedValue } from '../hooks/debounce'

export const AlbumSearch = ({ title }: { title: string }) => {
  const debouncedTitle = useDebouncedValue(title)

  dc.useEffect(() => {
    if (debouncedTitle) searchAlbum(debouncedTitle)
  }, [debouncedTitle])
}
```

## API

```ts
useDebouncedState<T>(defaultValue: T, delay = 175)
// => readonly [T, (value: T) => void]

useDebouncedValue<T>(value: T, delay = 600)
// => T
```

Pending timers are cleared when the component unmounts.
