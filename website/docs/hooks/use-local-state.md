---
sidebar_position: 2
---

# useLocalState

Like `useState`, but the value is kept in `localStorage`, so it survives closing the note or reloading Obsidian.

## Installation

```bash
npx papacore install useLocalState
```

This copies `local-state.ts` to `src/Datacore/hooks/`.

## Basic Usage

```tsx
import { useLocalState } from '../hooks/local-state'

const [isKanban, setIsKanban] = useLocalState('my-vault:tasks:is-kanban', false)
```

The value is stored as JSON, so it can be any serializable value: strings, numbers, booleans, arrays or plain objects. If the stored value cannot be parsed, the hook returns the default value.

## Local state or frontmatter state?

| | `useLocalState` | [useFrontmatterState](./use-frontmatter-state.md) |
|---|---|---|
| Stored in | The device's `localStorage` | The note's frontmatter |
| Syncs between devices | No | Yes, with the vault |
| Changes the note | No | Yes |
| Good for | View preferences (layout, last tab, filters) | Data that belongs to the note |

## Keys

Every view in Obsidian, and every plugin, shares the same `localStorage`. Prefix your keys, for example `my-vault:tasks:view`, to avoid clashes.

Two components using the same key do not update each other while mounted: each reads the stored value when it mounts.

## API

```ts
useLocalState<T>(key: string, defaultValue: T)
// => readonly [T, Dispatch<StateUpdater<T>>]
```
