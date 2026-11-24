import type { SoundOption, ThemeId, ThemeOption, TimerMode } from './types'

export const THEMES: ThemeOption[] = [
  {
    id: 'claro',
    name: 'Claro sereno',
    family: 'Minimalista claro',
    promise: 'Papel, luz de mañana y tinta verde.',
    swatch: ['#f2eee4', '#2f5a44', '#e9c46a'],
  },
  {
    id: 'bosque',
    name: 'Bosque nocturno',
    family: 'Musgo y luna',
    promise: 'Aire frío, sombra de pinos y luz de farol.',
    swatch: ['#08140f', '#c8e69a', '#e6b877'],
  },
  {
    id: 'neon',
    name: 'Neón',
    family: 'Cyberpunk',
    promise: 'Asfalto, cian eléctrico y pulso de ciudad.',
    swatch: ['#060a11', '#5cf2d6', '#ff4d8d'],
  },
  {
    id: 'retro',
    name: 'Retro cálido',
    family: 'Sol de los setenta',
    promise: 'Crema, terracota y una tarde que no corre.',
    swatch: ['#ead8b7', '#b8482a', '#2e5a4b'],
  },
]

export const DEFAULT_THEME: ThemeId = 'bosque'

export const TIMER_MODES: Record<
  TimerMode,
  { label: string; shortLabel: string; minutes: number; hint: string }
> = {
  focus: {
    label: 'Enfoque',
    shortLabel: 'Enfoque',
    minutes: 25,
    hint: 'Una sola cosa durante veinticinco minutos.',
  },
  short: {
    label: 'Pausa corta',
    shortLabel: 'Pausa',
    minutes: 5,
    hint: 'Cinco minutos para mirar por la ventana.',
  },
  long: {
    label: 'Pausa larga',
    shortLabel: 'Larga',
    minutes: 15,
    hint: 'Quince minutos: agua, cuerpo, aire.',
  },
}

export const MODE_ORDER: TimerMode[] = ['focus', 'short', 'long']

export const SOUNDS: SoundOption[] = [
  {
    id: 'rain',
    label: 'Lluvia',
    description: 'Goteo constante sobre el cristal',
    defaultVolume: 46,
  },
  {
    id: 'cafe',
    label: 'Cafetería',
    description: 'Murmullo cálido, tazas lejanas',
    defaultVolume: 34,
  },
  {
    id: 'fire',
    label: 'Chimenea',
    description: 'Madera que cruje despacio',
    defaultVolume: 32,
  },
  {
    id: 'wind',
    label: 'Viento',
    description: 'Aire que sube entre los árboles',
    defaultVolume: 28,
  },
]

export const STORAGE_PREFIX = 'focusbento:v1:'
