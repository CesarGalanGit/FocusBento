import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { MODE_ORDER, TIMER_MODES } from '../data'
import { usePersistentState } from '../hooks/usePersistentState'
import { useNow } from '../hooks/useNow'
import { getAmbientEngine } from '../lib/audio'
import { formatDuration } from '../lib/date'
import { todayKey } from '../lib/storage'
import type { SessionLog, TimerMode } from '../types'
import { CheckIcon, PauseIcon, PlayIcon, ResetIcon } from './Icons'

const RADIUS = 118
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const TICKS = Array.from({ length: 60 }, (_, index) => index)

export function TimerCard() {
  const now = useNow(60_000)
  const [mode, setMode] = useState<TimerMode>('focus')
  const [remaining, setRemaining] = useState(TIMER_MODES.focus.minutes * 60)
  const [running, setRunning] = useState(false)
  const [endAt, setEndAt] = useState<number | null>(null)
  const [completedPulse, setCompletedPulse] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [sessionLog, setSessionLog] = usePersistentState<SessionLog>('sessions', {
    date: todayKey(),
    count: 0,
  })
  const completionLock = useRef(false)

  const duration = TIMER_MODES[mode].minutes * 60
  const sessionsToday = sessionLog.date === todayKey(now) ? sessionLog.count : 0
  const progress = Math.min(1, Math.max(0, 1 - remaining / duration))
  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const isFresh = remaining >= duration && !running
  const primaryLabel = running ? 'Pausar' : remaining < duration ? 'Continuar' : 'Empezar'
  const filledDots = sessionsToday === 0 ? 0 : sessionsToday % 4 === 0 ? 4 : sessionsToday % 4

  const complete = useCallback(() => {
    if (completionLock.current) return
    completionLock.current = true
    const finishedMode = mode
    const nextCount = finishedMode === 'focus' ? sessionsToday + 1 : sessionsToday
    const nextMode: TimerMode =
      finishedMode === 'focus' ? (nextCount % 4 === 0 ? 'long' : 'short') : 'focus'

    setRunning(false)
    setEndAt(null)
    setMode(nextMode)
    setRemaining(TIMER_MODES[nextMode].minutes * 60)
    setCompletedPulse(true)
    setNotice(
      finishedMode === 'focus'
        ? 'Ronda completada. La pausa ya está lista.'
        : 'Pausa terminada. Cuando quieras, volvemos.',
    )
    setAnnouncement(
      `${TIMER_MODES[finishedMode].label} completado. Ahora: ${TIMER_MODES[nextMode].label.toLowerCase()}.`,
    )

    if (finishedMode === 'focus') {
      setSessionLog({
        date: todayKey(),
        count: nextCount,
      })
    }

    getAmbientEngine().playChime()
    if (typeof navigator.vibrate === 'function') navigator.vibrate(14)
    window.setTimeout(() => {
      completionLock.current = false
    }, 700)
  }, [mode, sessionsToday, setSessionLog])

  useEffect(() => {
    if (!running || endAt === null) return
    const tick = () => {
      const next = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
      setRemaining(next)
      if (next <= 0) complete()
    }
    tick()
    const id = window.setInterval(tick, 250)
    return () => window.clearInterval(id)
  }, [running, endAt, complete])

  useEffect(() => {
    if (!completedPulse) return
    const id = window.setTimeout(() => setCompletedPulse(false), 1600)
    return () => window.clearTimeout(id)
  }, [completedPulse])

  useEffect(() => {
    const base = 'FocusBento — tu mesa de enfoque'
    if (running) {
      document.title = `${formatDuration(remaining)} · ${TIMER_MODES[mode].label} — FocusBento`
    } else if (remaining < duration) {
      document.title = `En pausa · ${TIMER_MODES[mode].label} — FocusBento`
    } else {
      document.title = base
    }
    return () => {
      document.title = base
    }
  }, [running, remaining, mode, duration])

  const toggleTimer = () => {
    if (running) {
      const next = endAt === null ? remaining : Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
      setRemaining(next)
      setRunning(false)
      setEndAt(null)
      setAnnouncement('Temporizador en pausa.')
      return
    }
    const base = remaining <= 0 ? duration : remaining
    completionLock.current = false
    setRemaining(base)
    setEndAt(Date.now() + base * 1000)
    setRunning(true)
    setCompletedPulse(false)
    setNotice(null)
    setAnnouncement(`${TIMER_MODES[mode].label} en marcha.`)
    if (typeof navigator.vibrate === 'function') navigator.vibrate(8)
  }

  const resetTimer = () => {
    completionLock.current = false
    setRunning(false)
    setEndAt(null)
    setRemaining(duration)
    setCompletedPulse(false)
    setNotice(null)
    setAnnouncement('Temporizador reiniciado.')
  }

  const selectMode = (next: TimerMode) => {
    if (next === mode) return
    completionLock.current = false
    setMode(next)
    setRemaining(TIMER_MODES[next].minutes * 60)
    setRunning(false)
    setEndAt(null)
    setCompletedPulse(false)
    setNotice(null)
    setAnnouncement(`${TIMER_MODES[next].label}, ${TIMER_MODES[next].minutes} minutos.`)
  }

  const onModeKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
      return
    }
    event.preventDefault()
    const index = MODE_ORDER.indexOf(mode)
    let nextIndex = index
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % MODE_ORDER.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
      nextIndex = (index - 1 + MODE_ORDER.length) % MODE_ORDER.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = MODE_ORDER.length - 1
    const next = MODE_ORDER[nextIndex]
    selectMode(next)
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')
    buttons[nextIndex]?.focus()
  }

  return (
    <article className={`card timer-card${completedPulse ? ' is-complete' : ''}`} aria-labelledby="timer-title">
      <div className="timer-top">
        <div>
          <p className="card-label card-label-inverse">{TIMER_MODES[mode].label}</p>
          <h2 className="timer-heading" id="timer-title">
            {running ? 'El tiempo corre a tu favor.' : 'Haz sitio para una sola cosa.'}
          </h2>
        </div>
        <span className={`timer-status${running ? ' is-live' : ''}`} aria-hidden="true">
          <span className="timer-status-dot" />
          {running ? 'En marcha' : remaining < duration ? 'En pausa' : 'Listo'}
        </span>
      </div>

      <div className="timer-layout">
        <div className="timer-dial">
          <svg viewBox="0 0 280 280" className="timer-svg" aria-hidden="true">
            <g className="timer-ticks">
              {TICKS.map((tick) => (
                <line
                  key={tick}
                  x1="140"
                  y1={tick % 5 === 0 ? '11' : '13'}
                  x2="140"
                  y2={tick % 5 === 0 ? '19' : '17'}
                  transform={`rotate(${tick * 6} 140 140)`}
                />
              ))}
            </g>
            <circle className="timer-track" cx="140" cy="140" r={RADIUS} />
            <circle
              className="timer-progress"
              cx="140"
              cy="140"
              r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="timer-dial-inner">
            <span className="timer-mode-inside">{TIMER_MODES[mode].label}</span>
            <span className="timer-time" aria-live="off">
              {formatDuration(remaining)}
            </span>
            <span className="timer-dial-foot">
              {running ? 'concéntrate en lo próximo' : remaining < duration ? 'pausa, no abandono' : TIMER_MODES[mode].hint}
            </span>
          </div>
          {completedPulse && (
            <span className="timer-complete-mark" aria-hidden="true">
              <CheckIcon size={26} />
            </span>
          )}
        </div>
        <span
          className="sr-only"
          role="progressbar"
          aria-label="Progreso de la sesión"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        />

        <div className="timer-side">
          <div
            className="timer-modes"
            role="radiogroup"
            aria-label="Duración del temporizador"
            onKeyDown={onModeKeyDown}
          >
            {MODE_ORDER.map((entry) => (
              <button
                key={entry}
                type="button"
                role="radio"
                aria-checked={entry === mode}
                aria-label={`${TIMER_MODES[entry].label}, ${TIMER_MODES[entry].minutes} minutos`}
                tabIndex={entry === mode ? 0 : -1}
                className={`timer-mode${entry === mode ? ' is-active' : ''}`}
                onClick={() => selectMode(entry)}
              >
                <span>{TIMER_MODES[entry].shortLabel}</span>
                <span className="timer-mode-minutes">{TIMER_MODES[entry].minutes}′</span>
              </button>
            ))}
          </div>

          <div className="timer-actions">
            <button type="button" className="timer-primary" onClick={toggleTimer}>
              <span className="timer-primary-icon">
                {running ? <PauseIcon size={19} /> : <PlayIcon size={19} />}
              </span>
              {primaryLabel}
            </button>
            <button
              type="button"
              className="timer-reset"
              onClick={resetTimer}
              disabled={!running && isFresh}
            >
              <ResetIcon size={17} />
              <span>Reiniciar</span>
            </button>
          </div>

          <div className="timer-session">
            <div className="timer-session-top">
              <span>Rondas de hoy</span>
              <span className="timer-session-count">
                {sessionsToday} {sessionsToday === 1 ? 'ronda' : 'rondas'}
              </span>
            </div>
            <div className="timer-dots" aria-hidden="true">
              {Array.from({ length: 4 }, (_, index) => (
                <span key={index} className={index < filledDots ? 'is-filled' : ''} />
              ))}
            </div>
            <p className="timer-session-hint">
              {sessionsToday >= 4
                ? 'Cuatro rondas: te has ganado la pausa larga.'
                : 'Cada cuatro rondas, una pausa larga.'}
            </p>
          </div>
        </div>
      </div>

      <div className="timer-bottom">
        <p className={`timer-notice${notice ? ' is-visible' : ''}`}>
          {notice ?? TIMER_MODES[mode].hint}
        </p>
        <span className="timer-mode-rule" aria-hidden="true">
          {String(TIMER_MODES[mode].minutes).padStart(2, '0')} min
        </span>
      </div>

      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </article>
  )
}
