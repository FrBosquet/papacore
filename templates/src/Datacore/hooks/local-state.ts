import type { Dispatch, StateUpdater } from 'preact/hooks'
import { useState } from 'preact/hooks'

const readLocalState = <T>(key: string, defaultValue: T): T => {
  const raw = localStorage.getItem(key)
  if (raw === null) return defaultValue

  try {
    return JSON.parse(raw) as T
  } catch {
    return defaultValue
  }
}

/**
 * Like useState, but the value is kept in localStorage as JSON, so it
 * survives reloads. It is per device: it does not sync with the vault.
 *
 * Prefix your keys (e.g. `my-vault:tasks:view`) to avoid clashes with other
 * plugins, since every view in Obsidian shares the same localStorage.
 */
export const useLocalState = <T>(key: string, defaultValue: T) => {
  const [state, setState] = useState<T>(() => readLocalState(key, defaultValue))

  const setLocalState: Dispatch<StateUpdater<T>> = (nextState) => {
    setState((prevState) => {
      const resolvedState =
        typeof nextState === 'function' ? (nextState as (prev: T) => T)(prevState) : nextState

      localStorage.setItem(key, JSON.stringify(resolvedState))
      return resolvedState
    })
  }

  return [state, setLocalState] as const
}
