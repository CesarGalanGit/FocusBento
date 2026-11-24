import { useLayoutEffect, useState } from 'react'
import { ClockCard } from './components/ClockCard'
import { GoalsCard } from './components/GoalsCard'
import { Header } from './components/Header'
import { NotesCard } from './components/NotesCard'
import { Scene } from './components/Scene'
import { SoundCard } from './components/SoundCard'
import { TimerCard } from './components/TimerCard'
import { applyTheme, changeTheme, getInitialTheme } from './lib/theme'
import { writeThemeToStorage } from './lib/storage'
import type { ThemeId } from './types'

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => getInitialTheme())

  useLayoutEffect(() => {
    applyTheme(theme)
    writeThemeToStorage(theme)
  }, [theme])

  const applyThemeWithEffects = (next: ThemeId) => {
    applyTheme(next)
    writeThemeToStorage(next)
    setTheme(next)
  }

  const onThemeChange = (next: ThemeId, point: { x: number; y: number }) => {
    changeTheme(next, applyThemeWithEffects, point)
  }

  return (
    <div className="app-shell">
      <Scene />
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <Header theme={theme} onThemeChange={onThemeChange} />
      <main id="main-content" className="bento" aria-label="Espacio de trabajo FocusBento">
        <ClockCard />
        <TimerCard />
        <SoundCard theme={theme} />
        <GoalsCard />
        <NotesCard />
      </main>
    </div>
  )
}
