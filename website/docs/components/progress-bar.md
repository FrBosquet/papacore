---
sidebar_position: 9
---

# Progress Bar

A thin horizontal bar with the percentage next to it.

## Installation

```bash
npx papacore install progressBar
```

This copies `progress-bar.tsx` and `progress-bar.stories.tsx` to `src/Datacore/components/shared/`, along with `classMerge`.

## Basic Usage

```tsx
import { ProgressBar } from '../components/shared/progress-bar'

const done = tasks.filter((t) => t.value('status') === 'done').length

<ProgressBar progress={done / tasks.length} />
```

`progress` goes from 0 to 1. Values outside that range are clamped, and an invalid number (like `0 / 0`) counts as 0.

Pass `hideLabel` to show only the bar.

The bar has `role="progressbar"` and its `aria-value*` attributes, so screen readers announce it.

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `progress` | `number` | - | Progress from 0 to 1 |
| `className` | `string` | - | Additional classes |
| `hideLabel` | `boolean` | `false` | Hide the percentage |
