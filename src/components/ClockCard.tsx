import type { CSSProperties } from 'react'
import { useNow } from '../hooks/useNow'
import { dayProgress, formatDate, formatTime, getMoment } from '../lib/date'
import { MoonIcon, SunIcon, SunriseIcon, SunsetIcon } from './Icons'

export function ClockCard() {
  const now = useNow(1000)
  const moment = getMoment(now)
  const time = formatTime(now)
  const progress = dayProgress(now)
  const MomentIcon =
    moment.icon === 'sunrise'
      ? SunriseIcon
      : moment.icon === 'sunset'
        ? SunsetIcon
        : moment.icon === 'moon'
          ? MoonIcon
          : SunIcon

  return (
    <article className="card clock-card" aria-labelledby="clock-title">
      <div className="clock-top">
        <p className="card-label">
          <span className="live-dot" aria-hidden="true" />
          Ahora
        </p>
        <p className="clock-date">{formatDate(now)}</p>
      </div>

      <div className="clock-body">
        <p className="clock-time" aria-label={`${time.main} y ${time.seconds} segundos`}>
          <span>{time.main}</span>
          <span className="clock-seconds" aria-hidden="true">
            {time.seconds}
          </span>
        </p>
        <h2 className="clock-greeting" id="clock-title">
          {moment.greeting}.
        </h2>
        <p className="clock-message">{moment.message}</p>
      </div>

      <div className="dayline">
        <div
          className="dayline-track"
          style={{ '--day-progress': `${progress}%` } as CSSProperties}
          aria-hidden="true"
        >
          <span className="dayline-fill" />
          <span className="dayline-marker">
            <MomentIcon size={13} />
          </span>
        </div>
        <div className="dayline-labels" aria-hidden="true">
          <span>00</span>
          <span>06</span>
          <span>12</span>
          <span>18</span>
          <span>24</span>
        </div>
        <div className="dayline-meta">
          <span className="dayline-phase">
            <MomentIcon size={13} />
            {moment.phase}
          </span>
          <span>{Math.round(progress)}% del día</span>
        </div>
      </div>
    </article>
  )
}
