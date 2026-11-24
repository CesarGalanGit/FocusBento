import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { THEMES } from '../data'
import type { ThemeId } from '../types'
import { CheckIcon, ChevronDownIcon } from './Icons'

interface ThemeSwitcherProps {
  theme: ThemeId
  onChange: (theme: ThemeId, point: { x: number; y: number }) => void
}

export function ThemeSwitcher({ theme, onChange }: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const wrapperRef = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const current = THEMES.find((entry) => entry.id === theme) ?? THEMES[0]

  const close = (restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus())
    }
  }

  useEffect(() => {
    if (!open) return
    const index = THEMES.findIndex((entry) => entry.id === theme)
    const target = itemRefs.current[index]
    target?.focus()
  }, [open, theme])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const onItemKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = itemRefs.current.filter((item): item is HTMLButtonElement => item !== null)
    const currentIndex = items.findIndex((item) => item === document.activeElement)
    if (event.key === 'Escape') {
      event.preventDefault()
      close(true)
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const direction = event.key === 'ArrowDown' ? 1 : -1
      const nextIndex = (currentIndex + direction + items.length) % items.length
      items[nextIndex]?.focus()
      return
    }
    if (event.key === 'Home') {
      event.preventDefault()
      items[0]?.focus()
      return
    }
    if (event.key === 'End') {
      event.preventDefault()
      items[items.length - 1]?.focus()
    }
  }

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' && !open) {
      event.preventDefault()
      setOpen(true)
    }
  }

  return (
    <div
      className="theme-switcher"
      ref={wrapperRef}
      onBlur={(event) => {
        if (!open) return
        const next = event.relatedTarget as Node | null
        if (next && wrapperRef.current?.contains(next)) return
        window.setTimeout(() => {
          if (!wrapperRef.current?.contains(document.activeElement)) setOpen(false)
        }, 0)
      }}
    >
      <button
        type="button"
        className="theme-trigger"
        ref={triggerRef}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Atmósfera: ${current.name}. Cambiar tema`}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="theme-trigger-swatches" aria-hidden="true">
          {current.swatch.map((color) => (
            <span key={color} style={{ background: color }} />
          ))}
        </span>
        <span className="theme-trigger-label">{current.name}</span>
        <ChevronDownIcon size={15} className="theme-trigger-chevron" />
      </button>

      {open && (
        <div
          className="theme-panel"
          id={panelId}
          ref={panelRef}
          role="menu"
          aria-label="Elegir atmósfera"
          onKeyDown={onItemKeyDown}
        >
          <div className="theme-panel-head">
            <p className="theme-panel-title">Atmósfera</p>
            <p className="theme-panel-hint">Se guarda en este navegador.</p>
          </div>
          <div className="theme-options">
            {THEMES.map((option, index) => {
              const selected = option.id === theme
              return (
                <button
                  key={option.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  tabIndex={-1}
                  ref={(node) => {
                    itemRefs.current[index] = node
                  }}
                  className={`theme-option${selected ? ' is-selected' : ''}`}
                  style={
                    {
                      '--opt-bg': option.swatch[0],
                      '--opt-ink': option.swatch[1],
                      '--opt-accent': option.swatch[2],
                    } as CSSProperties
                  }
                  onClick={(event) => {
                    const point = { x: event.clientX, y: event.clientY }
                    setOpen(false)
                    onChange(option.id, point)
                    window.setTimeout(() => triggerRef.current?.focus(), 0)
                  }}
                >
                  <span className="theme-option-preview" aria-hidden="true">
                    <span className="theme-option-preview-dot" />
                  </span>
                  <span className="theme-option-text">
                    <span className="theme-option-name">{option.name}</span>
                    <span className="theme-option-family">{option.family}</span>
                  </span>
                  {selected && <CheckIcon size={18} className="theme-option-check" />}
                </button>
              )
            })}
          </div>
          <p className="theme-panel-foot">{current.promise}</p>
        </div>
      )}
    </div>
  )
}
