import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { usePersistentState } from '../hooks/usePersistentState'
import type { Goal } from '../types'
import { CheckIcon, CloseIcon, PlusIcon, TargetIcon, UndoIcon } from './Icons'

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function GoalsCard() {
  const [goals, setGoals] = usePersistentState<Goal[]>('goals', [])
  const [draft, setDraft] = useState('')
  const [celebratingId, setCelebratingId] = useState<string | null>(null)
  const [undo, setUndo] = useState<{ goal: Goal; index: number } | null>(null)
  const [status, setStatus] = useState('')
  const undoTimer = useRef<number | null>(null)
  const celebrateTimer = useRef<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const safeGoals = Array.isArray(goals) ? goals.slice(0, 3) : []
  const doneCount = safeGoals.filter((goal) => goal.done).length
  const full = safeGoals.length >= 3

  useEffect(() => {
    return () => {
      if (undoTimer.current) window.clearTimeout(undoTimer.current)
      if (celebrateTimer.current) window.clearTimeout(celebrateTimer.current)
    }
  }, [])

  const addGoal = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim().replace(/\s+/g, ' ')
    if (!text || full) return
    const goal: Goal = { id: makeId(), text: text.slice(0, 96), done: false, createdAt: Date.now() }
    setGoals((current) => [...current.slice(0, 2), goal])
    setDraft('')
    setStatus(`Prioridad añadida: ${goal.text}`)
    window.requestAnimationFrame(() => inputRef.current?.focus())
  }

  const toggleGoal = (id: string) => {
    const target = safeGoals.find((goal) => goal.id === id)
    if (!target) return
    const nextDone = !target.done
    setGoals((current) => current.map((goal) => (goal.id === id ? { ...goal, done: nextDone } : goal)))
    setStatus(nextDone ? `Prioridad completada: ${target.text}` : `Prioridad reabierta: ${target.text}`)
    if (nextDone) {
      setCelebratingId(id)
      if (celebrateTimer.current) window.clearTimeout(celebrateTimer.current)
      celebrateTimer.current = window.setTimeout(() => setCelebratingId(null), 760)
      if (typeof navigator.vibrate === 'function') navigator.vibrate(10)
    }
  }

  const deleteGoal = (id: string) => {
    const index = safeGoals.findIndex((goal) => goal.id === id)
    const target = safeGoals[index]
    if (!target) return
    setUndo({ goal: target, index })
    setGoals((current) => current.filter((goal) => goal.id !== id))
    setStatus(`Prioridad eliminada: ${target.text}`)
    if (undoTimer.current) window.clearTimeout(undoTimer.current)
    undoTimer.current = window.setTimeout(() => setUndo(null), 6500)
  }

  const undoDelete = () => {
    if (!undo) return
    setGoals((current) => {
      const next = [...current]
      next.splice(Math.min(undo.index, next.length), 0, undo.goal)
      return next.slice(0, 3)
    })
    setStatus(`Prioridad recuperada: ${undo.goal.text}`)
    setUndo(null)
    if (undoTimer.current) window.clearTimeout(undoTimer.current)
  }

  return (
    <article className="card goals-card" aria-labelledby="goals-title">
      <div className="card-head">
        <div>
          <p className="card-label">
            <TargetIcon size={14} />
            Hoy, sin ruido
          </p>
          <h2 className="card-title" id="goals-title">
            Tres prioridades
          </h2>
        </div>
        <span className="goals-count" aria-label={`${doneCount} de ${safeGoals.length} completadas`}>
          <strong>{doneCount}</strong>
          <span>/3</span>
        </span>
      </div>

      <div className="goals-body">
        {safeGoals.length === 0 ? (
          <div className="goals-empty">
            <span className="goals-empty-mark" aria-hidden="true">
              <TargetIcon size={22} />
            </span>
            <p>
              Nadie ha elegido todavía.
              <span>Empieza por lo que más pesa.</span>
            </p>
          </div>
        ) : (
          <ul className="goals-list">
            {safeGoals.map((goal) => {
              const celebrating = celebratingId === goal.id
              return (
                <li
                  key={goal.id}
                  className={`goal-row${goal.done ? ' is-done' : ''}${celebrating ? ' is-celebrating' : ''}`}
                >
                  <button
                    type="button"
                    className="goal-check"
                    role="checkbox"
                    aria-checked={goal.done}
                    aria-label={
                      goal.done ? `Marcar «${goal.text}» como pendiente` : `Completar «${goal.text}»`
                    }
                    onClick={() => toggleGoal(goal.id)}
                  >
                    <CheckIcon size={15} />
                    <span className="goal-burst" aria-hidden="true">
                      {Array.from({ length: 6 }, (_, index) => (
                        <i key={index} style={{ '--i': index } as CSSProperties} />
                      ))}
                    </span>
                  </button>
                  <span className="goal-text">{goal.text}</span>
                  <button
                    type="button"
                    className="goal-delete"
                    aria-label={`Eliminar «${goal.text}»`}
                    onClick={() => deleteGoal(goal.id)}
                  >
                    <CloseIcon size={15} />
                  </button>
                </li>
              )
            })}
          </ul>
        )}

        {undo && (
          <div className="goals-undo">
            <span>Prioridad eliminada.</span>
            <button type="button" onClick={undoDelete}>
              <UndoIcon size={14} />
              Deshacer
            </button>
          </div>
        )}
      </div>

      <div className="goals-foot">
        {full ? (
          <p className="goals-full">
            <CheckIcon size={14} />
            Tres es el límite. Cierra una para abrir espacio.
          </p>
        ) : (
          <form className="goals-form" onSubmit={addGoal}>
            <label className="sr-only" htmlFor="goal-input">
              Añadir una prioridad
            </label>
            <input
              id="goal-input"
              ref={inputRef}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Añadir una prioridad…"
              maxLength={96}
              autoComplete="off"
              enterKeyHint="done"
            />
            <button type="submit" aria-label="Añadir prioridad" disabled={!draft.trim()}>
              <PlusIcon size={18} />
            </button>
          </form>
        )}
        <p className="goals-meta">
          {safeGoals.length === 0
            ? 'Máximo tres. Siempre tres.'
            : `${safeGoals.length} ${safeGoals.length === 1 ? 'prioridad' : 'prioridades'} en juego`}
        </p>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {status}
      </span>
    </article>
  )
}
