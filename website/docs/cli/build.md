---
sidebar_position: 4
---

# papacore build

Build your project once without watching for changes.

## Usage

```bash
papacore build
```

The command takes no flags. Run it from the project root.

Or via the `build` script in your `package.json`:

```bash
npm run build
# or
pnpm build
```

## What It Does

The `build` command:

1. **Cleans** the `dist/` directory
2. **Reads** every `.ts` and `.tsx` file under `src/` (`.d.ts` files are skipped)
3. **Compiles** each file with Babel, using your project's `babel.config.js`
4. **Writes** `.tsx` files as `.jsx` and `.ts` files as `.js` in `dist/`, mirroring the `src/` structure
5. **Generates** a `.md` file next to the compiled `.jsx` for each `.stories.tsx` file
6. **Builds the CSS** by running PostCSS on `src/styles.css`

`build` only writes to `dist/`. It does not touch your vault; use [`papacore copy`](#after-building) for that.

## Build Process

The Babel plugins that ship with Papacore do three things: strip TypeScript types, rewrite imports/exports to Datacore's `dc.require` notation, and prefix React/Preact hooks with `dc.`. JSX is not converted; Datacore handles it.

### Component Transformation

**Input** (`src/Datacore/components/shared/button.tsx`):
```tsx
import type { ComponentChildren } from 'preact';
import { classMerge } from '../../utils/classMerge';

export function Button({ children }: { children: ComponentChildren }) {
  return <button className={classMerge('px-4 py-2')}>{children}</button>;
}
```

**Output** (`dist/Datacore/components/shared/button.jsx`):
```jsx
const { classMerge } = await dc.require('Datacore/utils/classMerge.js');

function Button({ children }) {
  return <button className={classMerge('px-4 py-2')}>{children}</button>;
}

return { Button };
```

- Type-only imports and imports from `react`, `preact` and `preact/hooks` are removed.
- Relative imports become paths relative to the `dist/` root, with the output extension (`.jsx` / `.js`).
- Every named export is collected into the final `return { ... }`.
- Hooks such as `useState` and `useEffect` become `dc.useState` and `dc.useEffect`.

### Story Files

For `src/Datacore/components/shared/button.stories.tsx`, the build writes both `button.stories.jsx` and `button.stories.md` in `dist/Datacore/components/shared/`. The markdown file contains a `datacorejsx` block that loads and renders the story component.

### CSS Processing

Papacore runs `postcss-cli` directly with Node (your project's copy, or the one bundled with papacore), so it works the same with npm, yarn or pnpm. It is equivalent to:

```bash
postcss src/styles.css -o dist/styles.css
```

This processes `src/styles.css` through Tailwind (via `@tailwindcss/postcss` and your `postcss.config.js`) and writes the result to `dist/styles.css`. A CSS error is logged but does not fail the build. `papacore build-css` runs only this step.

## Output Structure

After building, `dist/` mirrors your `src/` structure:

```
dist/
├── Datacore/
│   ├── components/
│   │   └── shared/
│   │       ├── button.jsx
│   │       ├── button.stories.jsx
│   │       ├── button.stories.md
│   │       ├── dialog.jsx
│   │       └── link.jsx
│   ├── utils/
│   │   ├── classMerge.js
│   │   ├── classVariants.js
│   │   ├── files.js
│   │   ├── markdown.js
│   │   └── time.js
│   └── views/
│       └── Sample.jsx
└── styles.css
```

## Configuration

The build is driven by the `babel.config.js` and `src/styles.css` (plus PostCSS config) in your project. `papacore.json` is not needed to build; it only stores the vault path used by `dev` and `copy`.

## When to Use

Use `build` instead of `dev` when:

- **Testing**: You want to verify the build output
- **CI/CD**: Running in a pipeline
- **Debugging**: Inspecting transformed code
- **One-off**: Not actively developing

Use [`dev`](./dev.md) for regular development work.

## After Building

After building, you can:

1. **Inspect output** in the `dist/` directory
2. **Copy to your vault** with `papacore copy` (add `-y` to skip the overwrite confirmation)
3. **Test in Obsidian** by opening the notes that use your views

## Troubleshooting

### Build Fails

A file that fails to compile is reported as `[!]` with the Babel error message. Check for:
- TypeScript or JSX syntax errors in your code
- Invalid Babel config

### Output Incorrect

Verify:
- `babel.config.js` lists the Papacore Babel plugins
- Imports use relative paths (there is no `@/` alias)

### CSS Not Processing

Ensure:
- `src/styles.css` exists
- `postcss.config.js` is present and `@tailwindcss/postcss` is installed in your project

## Related Commands

- [`papacore dev`](./dev.md) - Build + watch + install
