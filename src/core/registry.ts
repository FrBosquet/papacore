/**
 * Registry of installable components and utilities
 * Maps component names to their source files and dependencies
 */

export type InstallableItem = {
  /** Display name for the item */
  name: string;
  /** Description of what this item does */
  description: string;
  /** Category: component, util, view, or tooling */
  category: 'component' | 'util' | 'view' | 'tooling';
  /** Relative path from templates/ (for tooling) or templates/src/Datacore/ (for others) */
  sourcePath: string;
  /** Target path in user project */
  targetPath: string;
  /** Dependencies (other items that must be installed first) */
  dependencies: string[];
};

export const REGISTRY: Record<string, InstallableItem> = {
  // Utilities
  classmerge: {
    name: 'classMerge',
    description: 'Utility to merge Tailwind CSS classes without conflicts',
    category: 'util',
    sourcePath: 'utils/classMerge.ts',
    targetPath: 'utils/classMerge.ts',
    dependencies: [],
  },
  classvariants: {
    name: 'classVariants',
    description: 'Utility for creating component variants with type safety',
    category: 'util',
    sourcePath: 'utils/classVariants.ts',
    targetPath: 'utils/classVariants.ts',
    dependencies: ['classmerge'],
  },
  markdown: {
    name: 'markdown',
    description: 'Utilities for working with markdown and frontmatter',
    category: 'util',
    sourcePath: 'utils/markdown.ts',
    targetPath: 'utils/markdown.ts',
    dependencies: [],
  },
  files: {
    name: 'files',
    description: 'Utilities for files: get, open in a leaf, trash, sanitize file names',
    category: 'util',
    sourcePath: 'utils/files.ts',
    targetPath: 'utils/files.ts',
    dependencies: ['time'],
  },
  time: {
    name: 'time',
    description: 'Utilities for date and time formatting',
    category: 'util',
    sourcePath: 'utils/time.ts',
    targetPath: 'utils/time.ts',
    dependencies: [],
  },
  usefrontmatterstate: {
    name: 'useFrontmatterState',
    description: 'Hooks to keep a state in a note frontmatter property (useFrontmatterState, useFileFrontmatterState)',
    category: 'util',
    sourcePath: 'hooks/frontmatter.ts',
    targetPath: 'hooks/frontmatter.ts',
    dependencies: ['markdown'],
  },
  uselocalstate: {
    name: 'useLocalState',
    description: 'Hook like useState that keeps the value in localStorage',
    category: 'util',
    sourcePath: 'hooks/local-state.ts',
    targetPath: 'hooks/local-state.ts',
    dependencies: [],
  },
  debounce: {
    name: 'debounce',
    description: 'Hooks to debounce a state setter (useDebouncedState) or a value (useDebouncedValue)',
    category: 'util',
    sourcePath: 'hooks/debounce.ts',
    targetPath: 'hooks/debounce.ts',
    dependencies: [],
  },
  contenttransformer: {
    name: 'ContentTransformer',
    description: 'Edit markdown text: set frontmatter keys and insert content in sections',
    category: 'util',
    sourcePath: 'utils/ContentTransformer.ts',
    targetPath: 'utils/ContentTransformer.ts',
    dependencies: [],
  },
  uselongpress: {
    name: 'useLongPress',
    description: 'Hook to detect a long press on an element',
    category: 'util',
    sourcePath: 'hooks/use-long-press.ts',
    targetPath: 'hooks/use-long-press.ts',
    dependencies: [],
  },

  // Components
  button: {
    name: 'button',
    description: 'Button component with variants and loading states',
    category: 'component',
    sourcePath: 'components/shared/button.tsx',
    targetPath: 'components/shared/button.tsx',
    dependencies: ['classmerge', 'classvariants'],
  },
  dialog: {
    name: 'dialog',
    description: 'Dialog/modal component with useDialog hook',
    category: 'component',
    sourcePath: 'components/shared/dialog.tsx',
    targetPath: 'components/shared/dialog.tsx',
    dependencies: ['classmerge', 'button'],
  },
  link: {
    name: 'link',
    description: 'Link to a vault note (optionally created from a template), an URL or an action, with long press',
    category: 'component',
    sourcePath: 'components/shared/link.tsx',
    targetPath: 'components/shared/link.tsx',
    dependencies: ['classmerge', 'classvariants', 'files', 'uselongpress'],
  },
  toolbar: {
    name: 'toolbar',
    description: "Bar pinned to the top of the note's pane (needs the .pc-toolbar-host rules in styles.css)",
    category: 'component',
    sourcePath: 'components/shared/toolbar.tsx',
    targetPath: 'components/shared/toolbar.tsx',
    dependencies: ['classmerge'],
  },
  scroller: {
    name: 'scroller',
    description: 'Vertical scroll area with fading edges',
    category: 'component',
    sourcePath: 'components/shared/scroller.tsx',
    targetPath: 'components/shared/scroller.tsx',
    dependencies: ['classmerge'],
  },
  tabs: {
    name: 'tabs',
    description: 'Tab buttons over the content of the active tab',
    category: 'component',
    sourcePath: 'components/shared/tabs.tsx',
    targetPath: 'components/shared/tabs.tsx',
    dependencies: ['button'],
  },
  inputfield: {
    name: 'inputField',
    description: 'Labelled input with help text, error message and an optional action',
    category: 'component',
    sourcePath: 'components/shared/input-field.tsx',
    targetPath: 'components/shared/input-field.tsx',
    dependencies: ['classmerge'],
  },
  progressbar: {
    name: 'progressBar',
    description: 'Thin progress bar with its percentage',
    category: 'component',
    sourcePath: 'components/shared/progress-bar.tsx',
    targetPath: 'components/shared/progress-bar.tsx',
    dependencies: ['classmerge'],
  },
  longpressbutton: {
    name: 'longPressButton',
    description: 'Unstyled button with a click action and a long press action',
    category: 'component',
    sourcePath: 'components/shared/long-press-button.tsx',
    targetPath: 'components/shared/long-press-button.tsx',
    dependencies: ['uselongpress'],
  },
  contextmenu: {
    name: 'contextMenu',
    description: 'Button that opens a menu of actions with icons and dividers',
    category: 'component',
    sourcePath: 'components/shared/context-menu.tsx',
    targetPath: 'components/shared/context-menu.tsx',
    dependencies: ['classmerge', 'classvariants'],
  },

  // Views
  sample: {
    name: 'sample',
    description: 'Sample view component with usage examples',
    category: 'view',
    sourcePath: 'views/Sample.tsx',
    targetPath: 'views/Sample.tsx',
    dependencies: [],
  },

  // Tooling
  biome: {
    name: 'biome',
    description: 'Biome config for linting/formatting (also run: npm i -D @biomejs/biome)',
    category: 'tooling',
    sourcePath: 'config/biome.json',
    targetPath: 'biome.json',
    dependencies: [],
  },
  vscode: {
    name: 'vscode',
    description: 'VS Code settings for Tailwind IntelliSense',
    category: 'tooling',
    sourcePath: 'vscode/settings.json',
    targetPath: '.vscode/settings.json',
    dependencies: [],
  },
};

/**
 * Get an item from the registry
 */
export function getItem(name: string): InstallableItem | undefined {
  return REGISTRY[name.toLowerCase()];
}

/**
 * Get all items of a specific category
 */
export function getItemsByCategory(
  category: 'component' | 'util' | 'view'
): InstallableItem[] {
  return Object.values(REGISTRY).filter((item) => item.category === category);
}

/**
 * Resolve dependencies recursively
 * Returns array of items in installation order (dependencies first)
 */
export function resolveDependencies(itemName: string): InstallableItem[] {
  const item = getItem(itemName);
  if (!item) {
    return [];
  }

  const resolved: InstallableItem[] = [];
  const seen = new Set<string>();

  function resolve(name: string) {
    if (seen.has(name)) return;
    seen.add(name);

    const current = getItem(name);
    if (!current) return;

    // Resolve dependencies first
    for (const dep of current.dependencies) {
      resolve(dep);
    }

    resolved.push(current);
  }

  resolve(itemName);
  return resolved;
}

/**
 * List all available items
 */
export function listAll(): InstallableItem[] {
  return Object.values(REGISTRY);
}
