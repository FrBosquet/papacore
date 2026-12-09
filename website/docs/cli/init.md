---
sidebar_position: 3
---

# papacore init

Initialize a new Papacore project with all necessary files and configuration.

## Usage

```bash
npx papacore@latest init [project-name]
```

If you don't provide a project name, you'll be prompted to enter one. Use `--no-tooling` to skip creating `.vscode/settings.json`.

## What It Creates

The `init` command scaffolds a complete Papacore project:

```
my-project/
├── src/
│   ├── Datacore/
│   │   └── views/
│   │       └── Sample.tsx           # Example view
│   ├── dc.d.ts                      # Datacore types
│   └── styles.css                   # Tailwind styles
├── .vscode/
│   └── settings.json                # VS Code config
├── babel.config.js                  # Babel config
├── tailwind.config.js               # Tailwind config
├── tsconfig.json                    # TypeScript config
├── postcss.config.js                # PostCSS config
├── .gitignore
└── package.json
```

## Installed Dependencies

### Dependencies

- `@blacksmithgu/datacore` - Datacore types

### Dev Dependencies

- `papacore` - The Papacore build system
- `preact`, `typescript`, `@types/node`
- `tailwindcss`, `@tailwindcss/postcss`, `postcss`, `postcss-cli`

## Configuration Files

### babel.config.js

Configures Babel to transform your code:
- Transform imports/exports to Datacore format
- Transform React hooks to Preact hooks
- Handle JSX syntax

### tailwind.config.js

Configures Tailwind CSS v4:
- Sets up content paths
- Defines custom theme colors
- Configures CSS variables

### tsconfig.json

TypeScript configuration:
- JSX: Preact
- Module: ESNext
- Target: ES2022
- Strict type checking enabled

### Biome (optional)

Biome is not included by default. To add its config, run `papacore install biome` (and `npm i -D @biomejs/biome`).

## Next Steps

After initializing a project:

1. **Install dependencies**:
   ```bash
   cd my-project
   npm install
   ```

2. **Configure vault path**:
   ```bash
   npm run config
   ```

3. **Start development**:
   ```bash
   npm run dev
   ```

4. **Enable CSS snippet** in Obsidian Settings → Appearance

## Customization

After initialization, you can:

- Install components and utilities with `papacore install <item>`
- Add your own components to `src/Datacore/components/`
- Create new views in `src/Datacore/views/`
- Customize Tailwind theme in `tailwind.config.js`
- Add utilities to `src/Datacore/utils/`
- Modify the build process in `babel.config.js`

## Related Commands

- [`papacore config`](./config.md) - Configure vault path
- [`papacore dev`](./dev.md) - Start development
