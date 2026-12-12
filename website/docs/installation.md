---
sidebar_position: 2
---

# Installation

Learn how to create and set up a new Papacore project.

## Prerequisites

Before you start, make sure you have:

- **Node.js**: Version 18.0 or higher ([Download here](https://nodejs.org/))
- **Package Manager**: npm (comes with Node.js) or pnpm
- **Obsidian**: With the Datacore plugin installed
- **Code Editor**: VS Code recommended for best experience

## Creating a New Project

Create a project with the `init` command:

```bash
npx papacore@latest init my-project
cd my-project
npm install
```

This will:

1. Create a new directory called `my-project`
2. Set up the project structure
3. Create the Sample view, styles and configuration files

Components and utilities are installed on demand with `papacore install` (run it without arguments to list them).

## Project Structure

After initialization, your project will look like this:

```
my-project/
├── src/
│   ├── Datacore/
│   │   ├── components/          # Added with `papacore install`
│   │   ├── utils/               # Added with `papacore install`
│   │   └── views/               # Datacore views
│   │       └── Sample.tsx
│   ├── dc.d.ts                  # Datacore type definitions
│   └── styles.css               # Tailwind CSS
├── dist/                        # Built output (git-ignored)
├── babel.config.js
├── tailwind.config.js
├── tsconfig.json
├── postcss.config.js
└── package.json
```

## Configuration

### Configure Vault Path

After creating your project, configure where your Obsidian vault is located:

```bash
cd my-project
npm run config
# or
pnpm config
```

This will:
- Prompt you for your vault path
- Save the configuration to `papacore.json`
- Remember this for all future builds

Alternatively, you can manually create `papacore.json`:

```json
{
  "targetVault": "/path/to/your/obsidian/vault"
}
```

### Install Papacore CSS Snippet

Papacore generates a CSS file that needs to be enabled in Obsidian:

1. `papacore dev` and `papacore copy` copy the CSS file to: `[your-vault]/.obsidian/snippets/papacore.css`
2. In Obsidian, go to **Settings → Appearance → CSS Snippets**
3. Click the refresh icon
4. Enable the `papacore` snippet

Biome (linting/formatting) is not part of the default project. Add it with `papacore install biome`.

## Development Workflow

Start the development server:

```bash
npm run dev
# or
pnpm dev
```

This will:
- Build your components from `src/` to `dist/`
- Transform them to Datacore format
- Copy them to your vault
- Watch for file changes
- Reload the Datacore plugin in Obsidian after each rebuild (via the Obsidian CLI)

## Building for Production

To build your project once without watching:

```bash
npm run build
# or
pnpm build
```

## Next Steps

Now that you have Papacore installed:

- [Create Your First Component](./guides/first-component.md)
- [Learn about the CLI](./cli/overview.md)
- [Explore the Components](./components/button.md)
- [Use the Utilities](./utilities/class-merge.md)
