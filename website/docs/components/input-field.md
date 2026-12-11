---
sidebar_position: 7
---

# Input Field

A labelled input with optional help text, error message and an action next to it.

## Installation

```bash
npx papacore install inputField
```

This copies `input-field.tsx` and `input-field.stories.tsx` to `src/Datacore/components/shared/`, along with `classMerge`.

## Basic Usage

```tsx
import { useState } from 'preact/hooks'
import { InputField } from '../components/shared/input-field'

export const MyForm = () => {
  const [name, setName] = useState('')

  return (
    <InputField
      id="name"
      label="Name"
      placeholder="Type a name"
      value={name}
      onChange={(e) => setName(e.currentTarget.value)}
    />
  )
}
```

`id` is used as the input's `id` and `name`, and links the label to the input. Make it unique in the note.

## Help text, errors and actions

```tsx
<InputField
  id="url"
  label="URL"
  type="url"
  helpText="Paste a link to the album"
  error={urlError}
  action={<Button size="sm" onClick={fetchAlbum}>Fetch</Button>}
/>
```

When `error` is set, it shows under the label and the input gets `aria-invalid`.

## Numbers

For `type="number"`, `step` defaults to `"any"`, so decimals pass the browser's validation. Set `step="1"` to only accept integers.

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | - | Required. Input id and name |
| `label` | `string` | - | Label above the input |
| `value` | `string` | - | Controlled value |
| `defaultValue` | `string` | - | Initial value when uncontrolled |
| `onChange` | `InputOnChange` | - | Change handler |
| `onFocus` | `() => void` | - | Focus handler |
| `type` | `string` | `'text'` | Input type |
| `step` | `string` | `'any'` for numbers | Input step |
| `placeholder` | `string` | - | Placeholder |
| `pattern` | `string` | - | Validation pattern |
| `helpText` | `string` | - | Hint under the label |
| `error` | `string` | - | Error message |
| `disabled` | `boolean` | `false` | Disable the input |
| `action` | `ComponentChildren` | - | Element at the right of the input |
