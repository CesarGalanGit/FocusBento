import { STORAGE_PREFIX } from '../data'

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function readThemeFromStorage(): string | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + 'theme')
    if (raw === null) return null
    const parsed: unknown = JSON.parse(raw)
    return typeof parsed === 'string' ? parsed : raw
  } catch {
    return null
  }
}

export function writeThemeToStorage(theme: string): void {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + 'theme', JSON.stringify(theme))
  } catch {
    // The theme still applies for this session.
  }
}

export function todayKey(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
