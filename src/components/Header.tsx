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
      <span className="brand-mark" aria-hidden="true">
        <BrandMark size={23} />
      </span>
      <div className="header-actions">
        <ThemeSwitcher theme={theme} onChange={onThemeChange} />
      </div>
    </header>
  )
}
