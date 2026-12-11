---
sidebar_position: 2
---

# Theme Colors

Papacore components follow your Obsidian theme: light or dark mode, your accent color and community themes. They do it through semantic Tailwind colors that point to Obsidian's CSS variables.

## The colors

The template's `src/styles.css` defines them in an `@theme inline` block:

| Class suffix | Obsidian variable | Use |
|--------------|-------------------|-----|
| `accent` | `--interactive-accent` | Primary actions, highlights |
| `accent-hover` | `--interactive-accent-hover` | Hover state of `accent` |
| `on-accent` | `--text-on-accent` | Text over `accent` or `danger` |
| `interactive` | `--interactive-normal` | Secondary buttons |
| `interactive-hover` | `--interactive-hover` | Hover state of `interactive` |
| `surface` | `--background-primary` | Main background (panels, dialogs) |
| `surface-alt` | `--background-secondary` | Secondary background (cards, code) |
| `hover` | `--background-modifier-hover` | Hovered rows and tracks |
| `border` | `--background-modifier-border` | Borders and dividers |
| `fg` | `--text-normal` | Normal text |
| `muted` | `--text-muted` | Secondary text |
| `faint` | `--text-faint` | Hints |
| `link` | `--text-accent` | Links |
| `link-hover` | `--text-accent-hover` | Hovered links |
| `error` | `--text-error` | Error text |
| `success` | `--text-success` | Success text |
| `warning` | `--text-warning` | Warning text |
| `danger` | `--background-modifier-error` | Destructive actions |
| `danger-hover` | `--background-modifier-error-hover` | Hover state of `danger` |

Use them with any color utility:

```tsx
<section className="bg-surface-alt border border-border p-4">
  <h2 className="text-accent">Title</h2>
  <p className="text-muted">Secondary text</p>
</section>
```

## Why `@theme inline`

Obsidian defines its variables on `<body>`, not on `:root`. With `inline`, Tailwind writes the Obsidian variable straight into each utility (`.bg-accent { background-color: var(--interactive-accent) }`), so it resolves inside the note where the component renders.

## Projects created before these colors

`papacore install` copies components, not `styles.css`. If your project was created with an older template, copy the `@theme inline` block from the [template's styles.css](https://github.com/FrBosquet/papacore/blob/main/templates/src/styles.css) into your own `src/styles.css`. Without it, components render without colors.

## Your own palette

To use your own colors instead of the Obsidian theme, keep the same names and point them to your values:

```css
@theme inline {
  --color-accent: #9ece6a;
  --color-surface: #16161e;
  /* ... */
}
```

Every installed component picks them up without changes.
