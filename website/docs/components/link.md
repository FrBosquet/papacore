---
sidebar_position: 3
---

# Link

A link to a vault note, an external URL or an action. It keeps Obsidian's page preview on hover and accepts your own classes, which `dc.Link` does not.

## Installation

```bash
npx papacore install link
```

This copies `link.tsx` and `link.stories.tsx` to `src/Datacore/components/shared/`, along with `classMerge`, `classVariants`, `files`, `time` and the `useLongPress` hook.

## Basic Usage

```tsx
import { Link } from '../components/shared/link'

<Link path="Projects/Papacore.md">Papacore</Link>
```

`path` is the file path in the vault, with its extension. Click opens the note; Ctrl/Cmd + click opens it in a new tab.

## Targets

A link points to exactly one of these:

```tsx
// A note in the vault
<Link path="Notes/Hello.md">Hello</Link>

// An external URL, opened in the browser
<Link href="https://obsidian.md">Obsidian</Link>

// An action
<Link onClick={() => console.log('clicked')}>Run</Link>
```

## Creating the note

With `createIfNotExists`, clicking a link to a note that does not exist creates it and opens it:

```tsx
// From Templates/daily.md
<Link path="Journal/2026-12-11.md" createIfNotExists template="daily">
  Today
</Link>

// Empty note
<Link path="Inbox/New idea.md" createIfNotExists>
  New idea
</Link>
```

`template` is a note in the `Templates/` folder, without extension. If the template has [Templater](https://github.com/SilentVoid13/Templater) commands (`<% ... %>`) and Templater is enabled, they are resolved against the new note.

## Long press

`onLongPress` runs after holding the pointer down for 500ms. The click that ends a long press does not navigate:

```tsx
<Link path="Tasks/Write docs.md" onLongPress={() => dialog.open()}>
  Write docs
</Link>
```

## Variants and sizes

```tsx
<Link path="Welcome.md">Default</Link>
<Link path="Welcome.md" variant="plain">Plain</Link>
<Link path="Welcome.md" variant="button">Button</Link>

<Link path="Welcome.md" size="sm">Small</Link>
<Link path="Welcome.md" size="lg">Large</Link>
```

- `default`: uppercase, bold, accent color.
- `plain`: muted text that highlights on hover.
- `button`: looks like the default [Button](./button.md).

## Icons

```tsx
<Link path="Music/Hub.md" icon="disc-3" iconClassName="animate-spin">
  Music
</Link>
```

## Page preview

Note links render with the same markup as `dc.Link`: the `internal-link` class and a `data-href` attribute. That is what makes Obsidian show its page preview on hover (with Ctrl/Cmd if your Page preview settings require it). Papacore's Tailwind classes are `!important`, so they win over Obsidian's link styles.

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `path` | `string` | - | Vault file path with extension |
| `href` | `string` | - | External URL |
| `onClick` | `(e: MouseEvent) => void` | - | Action to run instead of navigating |
| `children` | `ComponentChildren` | - | Link content |
| `variant` | `'default' \| 'plain' \| 'button'` | `'default'` | Visual style |
| `size` | `'default' \| 'sm' \| 'lg'` | `'default'` | Text size |
| `icon` | `IconName` | - | Icon before the content |
| `iconClassName` | `string` | - | Classes for the icon |
| `className` | `string` | - | Additional classes |
| `tooltip` | `string` | - | Accessible label |
| `onLongPress` | `() => void \| Promise<void>` | - | Action on long press |
| `createIfNotExists` | `boolean` | `false` | Create the note if it does not exist |
| `template` | `string` | - | Template for the new note (requires `createIfNotExists`) |

Only one of `path`, `href` and `onClick` can be set.
