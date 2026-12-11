---
sidebar_position: 1
---

# Button

A flexible button component with variants, sizes, icons, and loading states.

## Installation

```bash
npx papacore install button
```

This copies `button.tsx` and `button.stories.tsx` to `src/Datacore/components/shared/`, along with the `classMerge` and `classVariants` utilities it depends on.

## Basic Usage

```tsx
// src/Datacore/views/MyView.tsx
import { Button } from '../components/shared/button';

export default function MyView() {
  return <Button>Click me</Button>;
}
```

## Variants

The Button component supports four visual variants:

### Default (Primary)

```tsx
<Button variant="default">Primary Button</Button>
```

Styled with the accent theme color, suitable for primary actions.

### Secondary

```tsx
<Button variant="secondary">Secondary Button</Button>
```

Styled like Obsidian's normal buttons, suitable for secondary actions.

### Warning

```tsx
<Button variant="warning">Delete</Button>
```

Styled with Obsidian's error color, suitable for destructive or warning actions.

### Ghost

```tsx
<Button variant="ghost">Cancel</Button>
```

Transparent, with muted text, suitable for low-emphasis actions and toolbars.

## Sizes

Control button size with the `size` prop:

```tsx
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">⚙</Button>
<Button size="icon-xs">⚙</Button>
```

- **sm**: Compact button for tight spaces
- **default**: Standard button size
- **lg**: Larger button for emphasis
- **icon**: Square button for single icons
- **icon-xs**: Extra small square button

## Icons

Add icons before or after the button text:

```tsx
<Button icon="plus">Add Item</Button>
<Button iconRight="arrow-right">Next</Button>
<Button icon="trash" iconRight="arrow-right">Delete & Continue</Button>
```

Icons use Datacore's icon system.

## Loading State

Show a loading spinner while async actions complete:

```tsx
function MyView() {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    await someAsyncOperation();
    setLoading(false);
  };

  return (
    <Button isLoading={loading} onClick={handleClick}>
      Save
    </Button>
  );
}
```

When `isLoading` is true:
- Button becomes disabled
- Loading spinner appears
- Original content fades out

## Disabled State

Disable user interaction:

```tsx
<Button disabled>Cannot Click</Button>
```

Disabled buttons:
- Have reduced opacity
- Show not-allowed cursor
- Don't respond to clicks

## Click Handler

Handle button clicks:

```tsx
<Button onClick={() => console.log('Clicked!')}>
  Click Me
</Button>
```

## Custom Styling

Add custom classes with `className`:

```tsx
<Button className="w-full mt-4">Full Width Button</Button>
```

Custom classes are merged with variant classes using `classMerge`, preventing Tailwind conflicts.

## Accessibility

### Tooltips

Add accessible labels:

```tsx
<Button size="icon" icon="settings" tooltip="Open settings" />
```

Sets the `aria-label` attribute for screen readers.

### Button Types

Specify HTML button types:

```tsx
<Button type="submit">Submit Form</Button>
<Button type="reset">Reset</Button>
<Button type="button">Regular Button</Button> {/* default */}
```

## Complete Example

```tsx
import { Button } from '../components/shared/button';
import { useState } from 'preact/hooks';

export default function CompleteExample() {
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
  };

  return (
    <div className="flex gap-2">
      <Button
        variant="default"
        icon="save"
        onClick={handleSave}
        isLoading={loading}
      >
        Save Changes
      </Button>

      <Button variant="secondary">
        Cancel
      </Button>

      <Button
        variant="warning"
        icon="trash"
        disabled={loading}
      >
        Delete
      </Button>
    </div>
  );
}
```

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ComponentChildren` | - | Button content |
| `variant` | `'default' \| 'secondary' \| 'warning' \| 'ghost'` | `'default'` | Visual style variant |
| `size` | `'sm' \| 'default' \| 'lg' \| 'icon' \| 'icon-xs'` | `'default'` | Button size |
| `icon` | `IconName` | - | Icon before text |
| `iconRight` | `IconName` | - | Icon after text |
| `className` | `string` | - | Additional CSS classes |
| `onClick` | `(e: MouseEvent) => void` | - | Click handler |
| `disabled` | `boolean` | `false` | Disable interaction |
| `isLoading` | `boolean` | `false` | Show loading state |
| `tooltip` | `string` | - | Accessible label |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `label` | `string \| null` | - | Alternative to children |
| `dataAttributes` | `Record<string, string>` | - | Extra attributes spread on the button, e.g. `{ 'data-id': '1' }` |
| `form` | `string` | - | Id of the form the button submits when it lives outside of it |

## Theming

The Button follows your Obsidian theme through the semantic colors defined in the template's `styles.css`, which map to Obsidian's CSS variables:

| Variant | Background | Text |
|---------|------------|------|
| `default` | `bg-accent` (`--interactive-accent`) | `text-on-accent` (`--text-on-accent`) |
| `secondary` | `bg-interactive` (`--interactive-normal`) | `text-fg` (`--text-normal`) |
| `warning` | `bg-danger` (`--background-modifier-error`) | `text-on-accent` |
| `ghost` | transparent | `text-muted` (`--text-muted`) |

See [Theme Colors](../guides/theme-colors.md) for the full list, and for projects created before these colors existed.
