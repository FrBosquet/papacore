import { useEffect, useRef, useState } from 'preact/hooks'

/**
 * Like useState, but the setter waits until it has not been called for
 * `delay` milliseconds before updating the state. Useful for an input that
 * triggers a query: typing fast only updates once.
 *
 * @example const [query, setQuery] = useDebouncedState('')
 */
export const useDebouncedState = <T>(defaultValue: T, delay = 175) => {
  const [state, setState] = useState(defaultValue)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeout.current) clearTimeout(timeout.current)
    }
  }, [])

  const setDebouncedState = (value: T) => {
    if (timeout.current) clearTimeout(timeout.current)

    timeout.current = setTimeout(() => {
      setState(value)
    }, delay)
  }

  return [state, setDebouncedState] as const
}

/**
 * Returns `value` once it has stopped changing for `delay` milliseconds.
 * Use it when the value comes from somewhere else (props, another hook).
 *
 * @example const debouncedTitle = useDebouncedValue(title, 600)
 */
export const useDebouncedValue = <T>(value: T, delay = 600) => {
  const [debounced, setDebounced] = useState<T>(value)

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebounced((current) => (Object.is(current, value) ? current : value))
    }, delay)

    return () => clearTimeout(timeout)
  }, [value, delay])

  return debounced
}
