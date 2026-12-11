---
sidebar_position: 2
---

# ContentTransformer

Edit markdown text before writing it to the vault: set frontmatter keys and insert content in sections. Typical use: fill a template before creating a note from it.

## Installation

```bash
npx papacore install ContentTransformer
```

This copies `ContentTransformer.ts` to `src/Datacore/utils/`.

## Basic Usage

```ts
import { ContentTransformer } from '../utils/ContentTransformer'

const content = await ContentTransformer.fromTemplate('task')
if (content) {
  content
    .setFrontmatter('status', 'backlog')
    .setFrontmatter('tags', ['2026-W50'])
    .insertInSection('Notes', '- Created from the task manager')

  await dc.app.vault.create('Tasks/New task.md', content.toString())
}
```

`fromTemplate` reads `Templates/<name>.md`. It returns `null` if the template does not exist, and also alerts if it exists but cannot be read. You can also start from any text with `new ContentTransformer(text)`.

## Methods

### `setFrontmatter(key, value)`

Sets a frontmatter key, creating the frontmatter if the text has none.

- Strings with `:`, `#` or line breaks are quoted.
- Arrays are written as a YAML list, each item quoted.
- Other objects are written as JSON.
- `null` removes the key if it exists.

```ts
new ContentTransformer('Body')
  .setFrontmatter('title', 'My note')
  .toString()
// ---
// title: My note
// ---
//
// Body
```

### `insertInSection(sectionTitle, content, createIfMissing = true)`

Inserts `content` at the end of the section whose heading is `sectionTitle` (any level, case insensitive), before the next heading of the same or a higher level. If the section does not exist, it is created as a `##` heading at the end of the text, unless `createIfMissing` is `false`.

### `toString()`

Returns the transformed text.

All the setters return the transformer, so calls can be chained.

## Limits

It edits the text line by line; it is not a full YAML parser. It handles flat keys and simple lists, which is what Obsidian properties use. Avoid it on frontmatter with nested objects: a nested key with the same name as the one you set can be matched instead.
