import { useEffect, useRef } from 'react'
import { getAmbientEngine } from '../lib/audio'
import type { SoundId, ThemeId } from '../types'

interface MixerVisualizerProps {
  active: boolean
  theme: ThemeId
  levels: Record<SoundId, number>
}

export function MixerVisualizer({ active, theme, levels }: MixerVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const context = canvas.getContext('2d')
    if (!context) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const engine = getAmbientEngine()
    let analyser = engine.getAnalyser()
    let data = new Uint8Array(analyser?.frequencyBinCount ?? 512)
    let width = 0
    let height = 0
    let frame = 0
    let disposed = false
    const styles = getComputedStyle(document.documentElement)
    const accent = styles.getPropertyValue('--sound-wave').trim() || '#c8e69a'
    const accentTwo = styles.getPropertyValue('--sound-wave-2').trim() || '#e6b877'

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawIdle = () => {
      context.clearRect(0, 0, width, height)
      const center = height / 2
      context.strokeStyle = `${accent}26`
      context.lineWidth = 1
      context.beginPath()
      context.moveTo(0, center)
      context.lineTo(width, center)
      context.stroke()

      const points = Math.max(24, Math.floor(width / 8))
      for (let layer = 0; layer < 2; layer += 1) {
        context.beginPath()
        for (let index = 0; index <= points; index += 1) {
          const x = (index / points) * width
          const phase = (index / points) * Math.PI * 3 + layer * 1.4
          const y = center + Math.sin(phase) * 2.4 + (layer === 1 ? 3 : 0)
          if (index === 0) context.moveTo(x, y)
          else context.lineTo(x, y)
        }
        context.strokeStyle = layer === 0 ? `${accent}55` : `${accentTwo}30`
        context.lineWidth = 1.2
        context.stroke()
      }
    }

    const drawLive = (time: number) => {
      if (!analyser) {
        analyser = engine.getAnalyser()
        if (analyser) data = new Uint8Array(analyser.frequencyBinCount)
      }
      context.clearRect(0, 0, width, height)
      const center = height / 2
      const margin = Math.max(6, width * 0.025)
      const usable = width - margin * 2
      const bars = Math.max(32, Math.min(72, Math.floor(usable / 7)))
      const gap = usable / bars
      const barWidth = Math.max(1.5, gap * 0.38)

      context.strokeStyle = `${accent}1f`
      context.lineWidth = 1
      context.beginPath()
      context.moveTo(margin, center)
      context.lineTo(width - margin, center)
      context.stroke()

      if (analyser) {
        analyser.getByteFrequencyData(data)
      }

      for (let index = 0; index < bars; index += 1) {
        let value: number
        if (reduce) {
          const peak = Math.max(...Object.values(levels)) / 100
          const shape = 0.45 + Math.abs(Math.sin(index * 0.42 + 1.3)) * 0.55
          value = Math.min(1, (0.14 + peak * 0.68) * shape)
        } else if (analyser) {
          const bin = 2 + Math.floor(Math.pow(index / bars, 1.35) * (data.length * 0.62))
          const raw = data[bin] / 255
          value = Math.pow(raw, 1.25)
        } else {
          value = 0.16 + Math.abs(Math.sin(index * 0.31 + time * 0.0012)) * 0.14
        }
        const wave = 0.08 + value * 0.78
        const half = Math.max(1.2, wave * (height * 0.39))
        const x = margin + index * gap + gap / 2
        context.lineCap = 'round'
        context.lineWidth = barWidth * 2.6
        context.strokeStyle = `${accent}14`
        context.beginPath()
        context.moveTo(x, center - half)
        context.lineTo(x, center + half)
        context.stroke()
        context.lineWidth = barWidth
        context.strokeStyle = index % 7 === 0 ? accentTwo : accent
        context.beginPath()
        context.moveTo(x, center - half)
        context.lineTo(x, center + half)
        context.stroke()
      }
    }

    const loop = (time: number) => {
      if (disposed) return
      if (reduce) {
        if (active) drawLive(time)
        else drawIdle()
        return
      }
      if (active) {
        drawLive(time)
        frame = window.requestAnimationFrame(loop)
      } else {
        drawIdle()
      }
    }

    resize()
    const observer = new ResizeObserver(() => {
      resize()
      if (reduce) {
        if (active) drawLive(performance.now())
        else drawIdle()
      }
    })
    observer.observe(wrap)
    frame = window.requestAnimationFrame(loop)

    return () => {
      disposed = true
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [active, theme, levels])

  return (
    <div className="mixer-visual" ref={wrapRef} data-active={active ? 'true' : 'false'}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}
