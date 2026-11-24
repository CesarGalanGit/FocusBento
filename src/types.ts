export type ThemeId = 'claro' | 'bosque' | 'neon' | 'retro'

export type TimerMode = 'focus' | 'short' | 'long'

export type SoundId = 'rain' | 'cafe' | 'fire' | 'wind'

export interface Goal {
  id: string
  text: string
  done: boolean
  createdAt: number
}

export interface SessionLog {
  date: string
  count: number
}

export type SaveState = 'idle' | 'saving' | 'saved' | 'error'

export interface ThemeOption {
  id: ThemeId
  name: string
  family: string
  promise: string
  swatch: [string, string, string]
}

export interface SoundOption {
  id: SoundId
  label: string
  description: string
  defaultVolume: number
}
