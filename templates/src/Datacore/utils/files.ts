import { fromStringToDatetime } from './time'

/** Where to open a file: same leaf (false), new tab (true or 'tab'), split or window */
export type PaneType = 'tab' | 'split' | 'window'

export const getPage = (path: string) => {
  return dc.api.page(path)
}

export const cleanPath = (path: string) => {
  // if path ends with md, return path
  if (path.endsWith('.md')) return path

  // if path ends with .base, return path
  if (path.endsWith('.base')) return path

  // otherwise, return path + .md
  return `${path}.md`
}

export const trimExtension = (path: string) => {
  // if path ends with md, return path without md
  if (path.endsWith('.md')) return path.slice(0, -3)

  // if path ends with .base, return path without .base
  if (path.endsWith('.base')) return path.slice(0, -5)

  // otherwise, return path
  return path
}

/**
 * Receives a daily note path whose file name is an ISO date, like
 * `Journal/YYYY-MM-DD.md`, and returns it as a datetime at local midnight.
 *
 * @param path
 */
export const getDailyNoteDatetime = (path: string) => {
  const dateStr = trimExtension(path).split('/').pop() as string

  // Interpret the ISO date in the user's local timezone (not UTC).
  return fromStringToDatetime(dateStr)
}

export const getResourcePath = (pathInVault: string) => {
  return dc.app.vault.adapter.getResourcePath(pathInVault)
}

export const getFileName = (path: string) => {
  const filename = path.split('/').pop()
  const extensionIndex = filename?.lastIndexOf('.')

  return extensionIndex !== -1 ? filename?.slice(0, extensionIndex) : filename
}

export const getFile = (path: string) => {
  return dc.app.vault.getFileByPath(path)
}

export const fileExists = (path: string) => {
  return getFile(path) !== null
}

/**
 * Get a workspace leaf to open a file in.
 *
 * @example getLeaf(e.ctrlKey || e.metaKey).openFile(file)
 */
export const getLeaf = (newLeaf: PaneType | boolean) => {
  return dc.app.workspace.getLeaf(newLeaf)
}

/** Move a file to the trash, following the user's "Deleted files" setting */
export const trashPage = async (path: string) => {
  const file = getFile(path)
  if (!file) return

  await dc.app.fileManager.trashFile(file)
}

const getTemplateContent = async (templateName: string) => {
  try {
    const templateFile = dc.app.vault.getFileByPath(
      `Templates/${templateName}.md`
    )

    if (templateFile) {
      return await dc.app.vault.read(templateFile)
    }
  } catch (error) {
    alert(
      `Error getting template: ${error instanceof Error ? error.message : error}`
    )
  }
  return null
}

type TemplaterPlugin = {
  templater: { overwrite_file_commands: (file: unknown, activeFile?: boolean) => Promise<void> }
}

/** Resolve Templater commands (<% ... %>) in a file, when Templater is installed and enabled */
const runTemplater = async (file: unknown) => {
  const plugins = (dc.app as unknown as {
    plugins: { getPlugin: (id: string) => TemplaterPlugin | null }
  }).plugins
  const templater = plugins.getPlugin('templater-obsidian')?.templater
  if (!templater) return

  await templater.overwrite_file_commands(file)
}

/**
 * Create a note from `Templates/<templateName>.md`.
 * If the template has Templater commands and Templater is enabled, they are
 * resolved against the new note.
 *
 * @returns the new file, or null if the template was not found
 */
export const createFromTemplate = async (
  targetPath: string,
  templateName: string
) => {
  const templateContent = await getTemplateContent(templateName)

  if (templateContent === null) {
    alert(`Template not found: Templates/${templateName}.md`)
    return null
  }

  const file = await dc.app.vault.create(targetPath, templateContent)

  // vault.create copies the template as-is
  if (templateContent.includes('<%')) {
    await runTemplater(file)
  }

  return file
}

export const writeAtTheEndOfTheFile = async (path: string, content: string) => {
  const file = getFile(path)
  if (file) {
    const fileContent = await dc.app.vault.read(file)
    const newContent = `${fileContent}\n${content}`
    await dc.app.vault.modify(file, newContent)
  }
}

/** Windows-forbidden, macOS `:` (legacy/cross-sync), control chars, Obsidian wikilink hazards. */
export const INVALID_FILENAME_CHARS = /[<>:"/\\|?*#^[\]{}]|\p{Cc}/u

/** Windows: names cannot end with a space or period. */
export const INVALID_FILENAME_TRAILING = /[.\s]$/

/** Windows reserved device names (case-insensitive, optional extension). */
export const INVALID_FILENAME_RESERVED =
  /^(con|prn|aux|nul|com[1-9]|lpt[1-9])($|\.)/i

export const isInvalidFilename = (name: string): boolean => {
  const trimmed = name.trim()
  if (trimmed === '') return false
  return (
    INVALID_FILENAME_CHARS.test(name) ||
    INVALID_FILENAME_TRAILING.test(name) ||
    INVALID_FILENAME_RESERVED.test(trimmed)
  )
}

/**
 * Turns a title into a vault-safe file name.
 * Characters forbidden on Windows, macOS, or in wikilinks are replaced with spaces.
 * Apostrophes and inner periods are kept.
 */
export const sanitizeFilename = (name: string): string => {
  const cleaned = name
    .replace(new RegExp(INVALID_FILENAME_CHARS.source, 'gu'), ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[.\s]+$/g, '')

  if (!cleaned) return ''
  if (INVALID_FILENAME_RESERVED.test(cleaned)) return `${cleaned}-`
  return cleaned
}
