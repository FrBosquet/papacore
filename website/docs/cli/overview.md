---
sidebar_position: 1
---

# CLI Overview

Papacore provides a command-line interface (CLI) to manage your development workflow.

## Installation

Create a new project with:

```bash
npx papacore@latest init my-project
```

The CLI is installed in the project as a dev dependency.

In your project, the CLI is available via npm/pnpm scripts:

```bash
npm run dev
npm run build
# etc.
```

## Available Commands

### Development Commands

- **[`papacore dev`](./dev.md)** - Start development mode with watching and hot-reload
- **[`papacore build`](./build.md)** - Build your project once
- **`papacore build-css`** - Build CSS only

### Project Setup Commands

- **[`papacore init`](./init.md)** - Initialize a new Papacore project
- **[`papacore config`](./config.md)** - Configure vault path and settings

### Utility Commands

- **`papacore install [item]`** - Install a component, utility, view or tooling item (no argument lists them)
- **`papacore copy`** - Copy built files to your vault (`-y` skips confirmation)
- **`papacore theme set-color <name> <hex>`** - Generate theme color shades
- **`papacore update-cli`** - Update the globally installed CLI

### Views

- **`papacore view list`** / **`add <Name>`** / **`copy`** - List views, create a new one, or copy a view snippet

## Getting Help

Get help for any command using the `--help` flag:

```bash
papacore --help
papacore dev --help
papacore build --help
```

## Version

Check your Papacore version:

```bash
papacore --version
```

## Common Workflows

### Starting a New Project

```bash
# Create project
npx papacore@latest init my-project

# Navigate to project and install dependencies
cd my-project
npm install

# Configure vault path
npm run config

# Start development
npm run dev
```

### Daily Development

```bash
# Start dev mode (build + watch + install + hot-reload)
npm run dev

# Make changes to your components in src/
# Changes automatically rebuild and sync to vault
# Datacore is reloaded through the Obsidian CLI
```

### Building for Production

```bash
# Build once
npm run build

# Then copy the built files to the vault
npm run copy
```

## Next Steps

- Learn about [development workflow](./dev.md)
- Understand [project configuration](./config.md)
