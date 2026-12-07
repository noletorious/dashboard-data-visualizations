import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

/** A filter kept in the address, so a view can be shared. Unknown values fall back. */
export function useUrlParam<T extends string>(key: string, allowed: readonly T[], fallback: T) {
  const [params, setParams] = useSearchParams()
  const raw = params.get(key)
  const value = allowed.find((option) => option === raw) ?? fallback

  const setValue = useCallback(
    (next: T) =>
      setParams(
        (current) => {
          const updated = new URLSearchParams(current)
          if (next === fallback) updated.delete(key)
          else updated.set(key, next)
          return updated
        },
        { replace: true }
      ),
    [key, fallback, setParams]
  )

  return [value, setValue] as const
}
