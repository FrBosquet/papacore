---
sidebar_position: 6
---

# Tabs

A row of tab buttons over the content of the active tab.

## Installation

```bash
npx papacore install tabs
```

This copies `tabs.tsx` and `tabs.stories.tsx` to `src/Datacore/components/shared/`, along with `button`, `classMerge` and `classVariants`.

## Basic Usage

```tsx
import { useState } from 'preact/hooks'
import { Tabs } from '../components/shared/tabs'

const TABS = ['Overview', 'Details'] as const

export const MyView = () => {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview')

  return (
    <Tabs
      tabs={TABS}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      tabContent={{
        Overview: <Overview />,
        Details: <Details />,
      }}
    />
  )
}
```

Declare the tabs `as const`: TypeScript then checks that `activeTab` is one of them and that `tabContent` has an entry for each.

The state lives outside the component, so you choose where to keep it: `useState`, [useLocalState](../hooks/use-local-state.md) to remember it per device, or [useFrontmatterState](../hooks/use-frontmatter-state.md) to save it in the note.

## Behavior

- Every tab stays mounted and the inactive ones are hidden, so a form or a scroll position survives switching tabs.
- The active tab uses the default [Button](./button.md) variant and the others the `ghost` variant.
- The component fills its container's height (`h-full`): give the container a height if the content should scroll inside it.

## Props Reference

| Prop | Type | Description |
|------|------|-------------|
| `tabs` | `readonly string[]` | Tab names, in order |
| `activeTab` | `string` | The active tab |
| `setActiveTab` | `(tab) => void` | Called with the clicked tab |
| `tabContent` | `Record<tab, JSX.Element>` | Content of each tab |
