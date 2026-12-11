---
sidebar_position: 8
---

# Scroller

A vertical scroll area that fades its top and bottom edges while there is more content to scroll in that direction.

## Installation

```bash
npx papacore install scroller
```

This copies `scroller.tsx` and `scroller.stories.tsx` to `src/Datacore/components/shared/`, along with `classMerge`.

## Basic Usage

```tsx
import { Scroller } from '../components/shared/scroller'

<Scroller className="max-h-64" wrapperClassName="gap-2">
  {tasks.map((task) => (
    <TaskRow key={task.$path} task={task} />
  ))}
</Scroller>
```

Give the scroller a height or a maximum height with `className`: without one it grows with its content and never scrolls.

## Fades

- At the top, only the bottom fade shows.
- In the middle, both show.
- At the bottom, only the top fade shows.
- If the content fits, neither shows.

The fades go from `surface` (the note's background) to transparent. On another background, change their color with `fadeClassName`:

```tsx
<div className="bg-surface-alt">
  <Scroller className="max-h-64" fadeClassName="from-surface-alt">
    ...
  </Scroller>
</div>
```

## Props Reference

| Prop | Type | Description |
|------|------|-------------|
| `children` | `ComponentChildren` | Content, laid out in a column |
| `className` | `string` | Classes for the scrolling element (set its height here) |
| `wrapperClassName` | `string` | Classes for the column around the children |
| `fadeClassName` | `string` | Classes for both fades |
