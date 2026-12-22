import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

/** useState that survives navigation and reloads. Falls back to memory if storage is blocked. */
export function useStored<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
  area: 'localStorage' | 'sessionStorage' = 'localStorage',
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    try {
      const parsed: unknown = JSON.parse(window[area].getItem(key) ?? 'null')
      return isValid(parsed) ? parsed : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      window[area].setItem(key, JSON.stringify(value))
    } catch {
      /* storage unavailable: keep working in memory */
    }
  }, [key, value, area])
  return [value, setValue]
}
