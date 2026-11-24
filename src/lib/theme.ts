import { flushSync } from 'react-dom'
import { THEMES } from '../data'
import { readThemeFromStorage } from './storage'
import type { ThemeId } from '../types'

interface ViewTransitionLike {
  ready: Promise<void>
  finished: Promise<void>
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => ViewTransitionLike
}

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && THEMES.some((theme) => theme.id === value)
}

export function getInitialTheme(): ThemeId {
  const stored = readThemeFromStorage()
  if (isThemeId(stored)) return stored
  const hour = new Date().getHours()
  return hour >= 7 && hour < 19 ? 'claro' : 'bosque'
}

export function applyTheme(id: ThemeId): void {
  const root = document.documentElement
  root.dataset.theme = id
  root.style.colorScheme = id === 'claro' || id === 'retro' ? 'light' : 'dark'
  const theme = THEMES.find((entry) => entry.id === id)
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => {
      meta.content = theme?.swatch[0] ?? '#08140f'
    })
}

export function changeTheme(
  next: ThemeId,
  setTheme: (theme: ThemeId) => void,
  point?: { x: number; y: number },
  after?: () => void,
): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as ViewTransitionDocument
  if (reduce || typeof doc.startViewTransition !== 'function') {
    setTheme(next)
    after?.()
    return
  }

  const x = point?.x ?? window.innerWidth - 80
  const y = point?.y ?? 48
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  const root = document.documentElement
  root.style.setProperty('--vt-x', `${x}px`)
  root.style.setProperty('--vt-y', `${y}px`)

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      setTheme(next)
      after?.()
    })
  })

  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
          pseudoElement: '::view-transition-new(root)',
        } as KeyframeAnimationOptions & { pseudoElement: string },
      )
    })
    .catch(() => {
      // View transitions are decorative; the theme already changed.
    })
}
