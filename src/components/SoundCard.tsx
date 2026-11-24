import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { SOUNDS } from '../data'
import { getAmbientEngine } from '../lib/audio'
import type { SoundId, ThemeId } from '../types'
import {
  CafeIcon,
  FireIcon,
  MuteIcon,
  RainIcon,
  VolumeIcon,
  WaveIcon,
  WindIcon,
} from './Icons'
import { MixerVisualizer } from './MixerVisualizer'

const ICONS = {
  rain: RainIcon,
  cafe: CafeIcon,
  fire: FireIcon,
  wind: WindIcon,
}

type Volumes = Record<SoundId, number>

const EMPTY: Volumes = { rain: 0, cafe: 0, fire: 0, wind: 0 }

interface SoundCardProps {
  theme: ThemeId
}

export function SoundCard({ theme }: SoundCardProps) {
  const [volumes, setVolumes] = useState<Volumes>(EMPTY)
  const lastVolumes = useRef<Volumes>({ ...EMPTY })
  const activeCount = Object.values(volumes).filter((value) => value > 0).length
  const muted = activeCount === 0

  const updateVolume = (id: SoundId, value: number) => {
    if (value > 0) lastVolumes.current[id] = value
    setVolumes((current) => ({ ...current, [id]: value }))
    getAmbientEngine().setVolume(id, value)
  }

  const toggleSound = (id: SoundId) => {
    const current = volumes[id]
    if (current > 0) {
      lastVolumes.current[id] = current
      updateVolume(id, 0)
    } else {
      const next = lastVolumes.current[id] > 0 ? lastVolumes.current[id] : 42
      updateVolume(id, next)
    }
  }

  const muteAll = () => {
    if (muted) return
    setVolumes((current) => {
      lastVolumes.current = current
      return { ...EMPTY }
    })
    getAmbientEngine().stopAll()
  }

  return (
    <article className="card sound-card" aria-labelledby="sound-title">
      <div className="sound-head">
        <div>
          <p className="card-label">
            <WaveIcon size={14} />
            Ambiente sonoro
          </p>
          <h2 className="sound-heading" id="sound-title">
            Mezcla tu clima.
          </h2>
        </div>
        <button
          type="button"
          className="sound-mute"
          onClick={muteAll}
          disabled={muted}
          aria-label="Silenciar todos los sonidos"
        >
          <MuteIcon size={16} />
          <span>Silenciar</span>
        </button>
      </div>

      <div className="sound-rows">
        {SOUNDS.map((sound) => {
          const SoundIcon = ICONS[sound.id]
          const volume = volumes[sound.id]
          const active = volume > 0
          return (
            <div key={sound.id} className={`sound-row${active ? ' is-active' : ''}`}>
              <button
                type="button"
                className="sound-toggle"
                aria-pressed={active}
                aria-label={`${sound.label}: ${active ? 'silenciar' : 'activar'}`}
                onClick={() => toggleSound(sound.id)}
              >
                <SoundIcon size={20} />
              </button>
              <div className="sound-main">
                <div className="sound-line">
                  <span className="sound-name">{sound.label}</span>
                  <span className="sound-readout">
                    {active ? (
                      <span className="sound-eq" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : (
                      <VolumeIcon size={13} />
                    )}
                    <span className="sound-value">{volume}</span>
                  </span>
                </div>
                <p className="sound-description">{sound.description}</p>
                <input
                  className="sound-slider"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={volume}
                  aria-label={`Volumen de ${sound.label.toLowerCase()}`}
                  style={{ '--pct': `${volume}%` } as CSSProperties}
                  onChange={(event) => updateVolume(sound.id, Number(event.target.value))}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="sound-field">
        <div className="sound-field-head">
          <span>Campo sonoro</span>
          <span>{muted ? 'en silencio' : `${activeCount} ${activeCount === 1 ? 'capa' : 'capas'}`}</span>
        </div>
        <div className="sound-field-body">
          <MixerVisualizer active={!muted} theme={theme} levels={volumes} />
          {muted && (
            <p className="sound-idle">
              El silencio también es un ambiente.
              <span>Sube una capa para empezar.</span>
            </p>
          )}
        </div>
      </div>

      <p className="sound-foot">Audio sintetizado en vivo. Sin descargas.</p>
    </article>
  )
}
