# Papacore

A framework to develop [Datacore](https://github.com/blacksmithgu/datacore) components for Obsidian with a regular web dev workflow: TypeScript, Preact, Tailwind CSS 4 and live updates.

Papacore reads your `.ts`/`.tsx` files, transforms imports and exports to the notation Datacore uses (`dc.require`), and copies the result to your vault while you work.

## Quick start

Requires Node.js 18+, Obsidian with the Datacore plugin, and the [Obsidian CLI](https://obsidian.md) (`obsidian` on your PATH) for `papacore dev`.

```bash
npx papacore@latest init my-vault
cd my-vault
npm install
npx papacore install button   # optional: install components/utils, run without args to list them
npm run config                # set the path of your Obsidian vault
npm run dev                   # build, watch and copy to the vault
```

Then in Obsidian:

1. Enable the **Datacore** community plugin.
2. Go to Settings -> Appearance -> CSS snippets and enable the `papacore` snippet (it is copied to `.obsidian/snippets/` by `papacore dev` and `papacore copy`).
3. Embed the sample view in any note:

````md
```datacorejsx
const { Sample } = await dc.require('Datacore/views/Sample.jsx');
return <Sample />
```
````

Edit `src/Datacore/views/Sample.tsx` and the view updates in Obsidian. In dev mode Papacore uses the Obsidian CLI to reload the Datacore plugin after each rebuild.

Files named `*.stories.tsx` generate a markdown note in the vault so you can preview a component.

## CLI commands

| Command | Description |
| --- | --- |
| `papacore init [name]` | Create a new project. `--no-tooling` skips the `.vscode/settings.json` file. |
| `papacore install [item]` | Install a component, util, view or tooling item from the registry. Without an argument it lists the available items. Dependencies are installed too. |
| `papacore dev` | Build, watch and copy to the vault, reloading Datacore through the Obsidian CLI. Asks for confirmation first. |
| `papacore build` | Build once into `dist/`. |
| `papacore copy` | Copy the built files to the vault. `-y` skips the confirmation. |
| `papacore config` | Set the target vault path (saved in `papacore.json`). |
| `papacore build-css` | Build the Tailwind CSS only. |
| `papacore theme set-color <name> <hex>` | Define a theme color with generated shades (50-950). |
| `papacore view list` | List the views in the project. |
| `papacore view add <Name>` | Create a new view. |
| `papacore view copy` | Copy a view snippet to the clipboard. |
| `papacore update-cli` | Update the globally installed CLI. |

## Installable items

Run `papacore install <item>`.

| Type | Items |
| --- | --- |
| Components | `button`, `dialog`, `link` |
| Utils | `classMerge`, `classVariants`, `markdown`, `files`, `time` |
| Views | `sample` |
| Tooling | `vscode` (Tailwind IntelliSense settings), `biome` (lint/format config; also run `npm i -D @biomejs/biome`) |

A new project ships only the Sample view, styles and config files. Everything else is installed on demand.

## Theme colors

```bash
npx papacore theme set-color primary ff0000
```

This generates shades 50-950 you can use as `bg-primary-300`, `text-primary-700` or `bg-primary-300/50`. The default Tailwind colors are also available.

## Documentation

https://frbosquet.github.io/papacore/

## Development

Built with TypeScript, Commander, Babel, Chokidar and Tailwind CSS.

```bash
pnpm install
pnpm run build      # generate icons, compile TypeScript, copy Babel plugins
pnpm run dev        # tsc --watch
pnpm test           # jest
node bin/papacore.js --help
```

Docs site (Docusaurus): `pnpm docs:dev`, `pnpm docs:build`.

### Publishing a new version

- Make your changes
- Commit
- Run `pnpm release <patch|minor|major>`
- The script will:
  - Run the tests and build
  - Update the changelog
  - Bump the version
  - Push the commit and the version tag
- The pushed tag runs the `Publish to npm` GitHub Actions workflow (`.github/workflows/publish.yml`), which publishes with npm trusted publishing. No npm login or token is needed

## License

MIT
