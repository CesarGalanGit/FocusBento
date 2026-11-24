import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { readStorage, writeStorage } from '../lib/storage'
import type { SaveState } from '../types'
import { CheckIcon, NoteIcon } from './Icons'

export function NotesCard() {
  const [text, setText] = useState(() => readStorage<string>('notes', ''))
  const [state, setState] = useState<SaveState>(() => (readStorage<string>('notes', '') ? 'saved' : 'idle'))
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const latest = useRef(text)
  const lastSaved = useRef(text)

  useEffect(() => {
    latest.current = text
  }, [text])

  const words = text.trim() ? text.trim().split(/\s+/).length : 0

  useEffect(() => {
    if (text === lastSaved.current) {
      setState(text ? 'saved' : 'idle')
      return
    }
    const timer = window.setTimeout(() => {
      const ok = writeStorage('notes', text)
      if (ok) {
        lastSaved.current = text
        setState('saved')
        setSavedAt(new Date())
      } else {
        setState('error')
      }
    }, 480)
    return () => window.clearTimeout(timer)
  }, [text])

  useEffect(() => {
    const flush = () => {
      writeStorage('notes', latest.current)
    }
    const onVisibility = () => {
      if (document.hidden) flush()
    }
    window.addEventListener('beforeunload', flush)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      flush()
      window.removeEventListener('beforeunload', flush)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  const onChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value)
    setState('saving')
  }

  const statusText =
    state === 'error'
      ? 'No se pudo guardar'
      : state === 'saving'
        ? 'Guardando…'
        : state === 'saved'
          ? savedAt
            ? `Guardado a las ${new Intl.DateTimeFormat('es-ES', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false,
              }).format(savedAt)}`
            : 'Guardado'
          : ''

  return (
    <article className="card notes-card" aria-labelledby="notes-title">
      <div className="card-head notes-head">
        <div>
          <p className="card-label">
            <NoteIcon size={14} />
            Notas al vuelo
          </p>
          <h2 className="card-title" id="notes-title">
            Ideas sueltas
          </h2>
        </div>
        {state !== 'idle' && (
          <span className={`notes-status is-${state}`} role="status" aria-live="polite">
            {state === 'saved' ? <CheckIcon size={13} /> : <span className="notes-status-dot" />}
            {statusText}
          </span>
        )}
      </div>

      <label className="sr-only" htmlFor="notes-area">
        Bloc de notas rápido
      </label>
      <textarea
        id="notes-area"
        className="notes-area"
        value={text}
        onChange={onChange}
        placeholder="Suelta aquí lo que no quieres olvidar…"
        spellCheck
        dir="auto"
      />

      <div className="notes-foot">
        <span>
          {words} {words === 1 ? 'palabra' : 'palabras'}
        </span>
        <span>Local y privado</span>
      </div>
    </article>
  )
}
