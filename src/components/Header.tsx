import type { ThemeId } from '../types'
import { BrandMark } from './Icons'
import { ThemeSwitcher } from './ThemeSwitcher'

interface HeaderProps {
  theme: ThemeId
  onThemeChange: (theme: ThemeId, point: { x: number; y: number }) => void
}

export function Header({ theme, onThemeChange }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <BrandMark size={27} />
        </span>
        <div className="brand-copy">
          <h1 className="brand-name">FocusBento</h1>
          <p className="brand-tagline">un rincón para concentrarte</p>
        </div>
      </div>
      <div className="header-actions">
        <span className="header-live">
          <span className="header-live-dot" aria-hidden="true" />
          Tu mesa, a tu ritmo
        </span>
        <ThemeSwitcher theme={theme} onChange={onThemeChange} />
      </div>
    </header>
  )
}
