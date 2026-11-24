import { useEffect, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { readStorage, writeStorage } from '../lib/storage'

export function usePersistentState<T>(
  key: string,
  initial: T | (() => T),
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    const fallback = typeof initial === 'function' ? (initial as () => T)() : initial
    return readStorage(key, fallback)
  })

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  return [value, setValue]
}
