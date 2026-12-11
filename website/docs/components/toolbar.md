---
sidebar_position: 5
---

# Toolbar

A bar pinned to the top of the note's pane, above the title. It stays visible while the note scrolls, which makes it a good place for the actions of a view.

## Installation

```bash
npx papacore install toolbar
```

This copies `toolbar.tsx` to `src/Datacore/components/shared/`, along with `classMerge`.

The toolbar also needs the `.pc-toolbar-host` rules from the template's `src/styles.css`. Projects created with an older template have to copy them by hand:

```css
.view-content:has(> .pc-toolbar-host) {
  display: flex;
  flex-direction: column;
}

.view-content:has(> .pc-toolbar-host) > :not(.pc-toolbar-host) {
  min-height: 0;
}

.pc-toolbar-host {
  flex-shrink: 0;
}

.view-content:has(> .markdown-reading-view[style*='display: none'])
  > .pc-toolbar-host[data-view='reading'],
.view-content:has(> .markdown-source-view[style*='display: none'])
  > .pc-toolbar-host[data-view='source'] {
  display: none;
}
```

## Basic Usage

```tsx
import { Button } from '../components/shared/button'
import { Toolbar } from '../components/shared/toolbar'

export const TaskManager = () => {
  return (
    <>
      <Toolbar>
        <Button icon="plus">New task</Button>
        <Button variant="ghost" icon="filter">Filter</Button>
      </Toolbar>
      {/* rest of the view */}
    </>
  )
}
```

Children keep working with Datacore hooks: the toolbar passes the view's context to them.

## How it works

- In a note pane, the toolbar is rendered at the top of the pane (`.view-content`), outside the note. Reading view and Live Preview each get their own, and the CSS hides the one whose view is hidden.
- In embeds, hover previews, canvas and other places without a note pane, it renders inline where you placed it.
- By default it collapses the note's properties, so the content starts right under the toolbar. Pass `collapseNoteProperties={false}` to keep them as they are.

Collapsing uses `MarkdownView.metadataEditor`, an internal Obsidian API: if a future Obsidian version changes it, the properties simply stay as they are.

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ComponentChildren` | - | Toolbar content |
| `className` | `string` | - | Additional classes for the bar |
| `collapseNoteProperties` | `boolean` | `true` | Collapse the note's properties while the toolbar is shown |
