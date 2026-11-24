import type { SoundId } from '../types'

type Channel = {
  gain: GainNode
}

const BASE_LEVELS: Record<SoundId, number> = {
  rain: 0.34,
  cafe: 0.22,
  fire: 0.3,
  wind: 0.36,
}

function makeNoiseBuffer(context: AudioContext, brown: boolean): AudioBuffer {
  const seconds = 3
  const buffer = context.createBuffer(1, Math.floor(context.sampleRate * seconds), context.sampleRate)
  const data = buffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < data.length; i += 1) {
    const white = Math.random() * 2 - 1
    if (brown) {
      last = (last + 0.02 * white) / 1.02
      data[i] = last * 3.4
    } else {
      data[i] = white
    }
  }
  return buffer
}

function smoothGain(param: AudioParam, value: number, time: number, duration = 0.18): void {
  param.cancelScheduledValues(time)
  param.setTargetAtTime(value, time, duration)
}

class AmbientEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private analyser: AnalyserNode | null = null
  private white: AudioBuffer | null = null
  private brown: AudioBuffer | null = null
  private channels = new Map<SoundId, Channel>()
  private volumes: Record<SoundId, number> = { rain: 0, cafe: 0, fire: 0, wind: 0 }

  private ensureContext(): AudioContext {
    if (this.ctx) return this.ctx
    const AudioCtor = window.AudioContext
    const context = new AudioCtor({ latencyHint: 'playback' })
    const master = context.createGain()
    master.gain.value = 0.72
    const analyser = context.createAnalyser()
    analyser.fftSize = 1024
    analyser.smoothingTimeConstant = 0.82
    master.connect(analyser)
    analyser.connect(context.destination)
    this.ctx = context
    this.master = master
    this.analyser = analyser
    this.white = makeNoiseBuffer(context, false)
    this.brown = makeNoiseBuffer(context, true)
    return context
  }

  private maybeResume(): void {
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
  }

  getAnalyser(): AnalyserNode | null {
    return this.analyser
  }

  hasLiveSound(): boolean {
    return Object.values(this.volumes).some((value) => value > 0)
  }

  private channelGain(id: SoundId): number {
    const volume = this.volumes[id] / 100
    return BASE_LEVELS[id] * Math.pow(volume, 1.45)
  }

  setVolume(id: SoundId, volume: number): void {
    const clamped = Math.max(0, Math.min(100, volume))
    const wasSilent = this.volumes[id] === 0
    this.volumes[id] = clamped
    if (clamped > 0 && wasSilent) {
      this.ensureContext()
      this.maybeResume()
      this.getChannel(id)
    }
    const ctx = this.ctx
    const channel = this.channels.get(id)
    if (ctx && channel) {
      smoothGain(channel.gain.gain, this.channelGain(id), ctx.currentTime, 0.22)
    }
    if (clamped > 0) this.maybeResume()
  }

  private startNoise(
    brown: boolean,
    destination: AudioNode,
    offset = 0,
    duration?: number,
  ): AudioBufferSourceNode | null {
    const ctx = this.ctx
    const buffer = brown ? this.brown : this.white
    if (!ctx || !buffer) return null
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    const start = (offset || Math.random()) * Math.max(0.01, buffer.duration - 0.05)
    source.connect(destination)
    source.start(0, start)
    if (duration) source.stop(ctx.currentTime + duration + 0.05)
    return source
  }

  private getChannel(id: SoundId): Channel | null {
    const existing = this.channels.get(id)
    if (existing) return existing
    const ctx = this.ctx
    const master = this.master
    if (!ctx || !master) return null

    const gain = ctx.createGain()
    gain.gain.value = 0
    gain.connect(master)
    const channel: Channel = { gain }
    this.channels.set(id, channel)

    if (id === 'rain') this.buildRain(gain)
    if (id === 'cafe') this.buildCafe(gain)
    if (id === 'fire') this.buildFire(gain)
    if (id === 'wind') this.buildWind(gain)

    return channel
  }

  private buildRain(destination: GainNode): void {
    const ctx = this.ctx
    if (!ctx) return
    const highpass = ctx.createBiquadFilter()
    highpass.type = 'highpass'
    highpass.frequency.value = 900
    highpass.Q.value = 0.4
    const lowpass = ctx.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = 8200
    highpass.connect(lowpass)
    const tone = ctx.createGain()
    tone.gain.value = 0.8
    lowpass.connect(tone)
    tone.connect(destination)
    this.startNoise(false, highpass)

    const body = ctx.createBiquadFilter()
    body.type = 'lowpass'
    body.frequency.value = 380
    const bodyGain = ctx.createGain()
    bodyGain.gain.value = 0.22
    body.connect(bodyGain)
    bodyGain.connect(destination)
    this.startNoise(true, body, Math.random())

    const drift = ctx.createOscillator()
    drift.frequency.value = 0.06
    const driftGain = ctx.createGain()
    driftGain.gain.value = 900
    drift.connect(driftGain)
    driftGain.connect(lowpass.frequency)
    drift.start()

    this.scheduleDrops()
  }

  private scheduleDrops(): void {
    window.setTimeout(() => {
      const ctx = this.ctx
      const channel = this.channels.get('rain')
      if (ctx && channel && this.volumes.rain > 1) {
        const now = ctx.currentTime
        const band = ctx.createBiquadFilter()
        band.type = 'bandpass'
        band.frequency.value = 1400 + Math.random() * 2200
        band.Q.value = 1.8
        const drop = ctx.createGain()
        const peak = 0.018 + Math.random() * 0.05
        drop.gain.setValueAtTime(0.0001, now)
        drop.gain.exponentialRampToValueAtTime(peak * (this.volumes.rain / 100), now + 0.008)
        drop.gain.exponentialRampToValueAtTime(0.0001, now + 0.14 + Math.random() * 0.2)
        band.connect(drop)
        drop.connect(channel.gain)
        this.startNoise(false, band, Math.random(), 0.45)
        window.setTimeout(() => drop.disconnect(), 600)
      }
      this.scheduleDrops()
    }, 180 + Math.random() * 700)
  }

  private buildCafe(destination: GainNode): void {
    const ctx = this.ctx
    if (!ctx) return
    const room = ctx.createBiquadFilter()
    room.type = 'lowpass'
    room.frequency.value = 1100
    const roomGain = ctx.createGain()
    roomGain.gain.value = 0.7
    room.connect(roomGain)
    roomGain.connect(destination)
    this.startNoise(true, room)

    const murmur = ctx.createBiquadFilter()
    murmur.type = 'bandpass'
    murmur.frequency.value = 480
    murmur.Q.value = 0.8
    const murmurGain = ctx.createGain()
    murmurGain.gain.value = 0.24
    murmur.connect(murmurGain)
    murmurGain.connect(destination)
    this.startNoise(false, murmur)

    const drift = ctx.createOscillator()
    drift.frequency.value = 0.09
    const driftGain = ctx.createGain()
    driftGain.gain.value = 190
    drift.connect(driftGain)
    driftGain.connect(murmur.frequency)
    drift.start()

    this.scheduleClinks()
  }

  private scheduleClinks(): void {
    window.setTimeout(() => {
      const ctx = this.ctx
      const channel = this.channels.get('cafe')
      if (ctx && channel && this.volumes.cafe > 1) {
        const now = ctx.currentTime
        const osc = ctx.createOscillator()
        osc.type = 'sine'
        osc.frequency.value = 1500 + Math.random() * 1700
        const bell = ctx.createGain()
        const volume = this.volumes.cafe / 100
        bell.gain.setValueAtTime(0.0001, now)
        bell.gain.exponentialRampToValueAtTime(0.018 * volume, now + 0.006)
        bell.gain.exponentialRampToValueAtTime(0.0001, now + 0.22 + Math.random() * 0.2)
        osc.connect(bell)
        bell.connect(channel.gain)
        osc.start(now)
        osc.stop(now + 0.55)
      }
      this.scheduleClinks()
    }, 1200 + Math.random() * 4200)
  }

  private buildFire(destination: GainNode): void {
    const ctx = this.ctx
    if (!ctx) return
    const rumble = ctx.createBiquadFilter()
    rumble.type = 'lowpass'
    rumble.frequency.value = 320
    const rumbleGain = ctx.createGain()
    rumbleGain.gain.value = 0.75
    rumble.connect(rumbleGain)
    rumbleGain.connect(destination)
    this.startNoise(true, rumble)

    this.scheduleCrackle()
  }

  private scheduleCrackle(): void {
    window.setTimeout(() => {
      const ctx = this.ctx
      const channel = this.channels.get('fire')
      if (ctx && channel && this.volumes.fire > 1) {
        const now = ctx.currentTime
        const band = ctx.createBiquadFilter()
        band.type = 'bandpass'
        band.frequency.value = 900 + Math.random() * 2400
        band.Q.value = 0.9
        const crackle = ctx.createGain()
        const volume = this.volumes.fire / 100
        const peak = (0.04 + Math.random() * 0.14) * volume
        crackle.gain.setValueAtTime(0.0001, now)
        crackle.gain.exponentialRampToValueAtTime(peak, now + 0.004)
        crackle.gain.exponentialRampToValueAtTime(0.0001, now + 0.04 + Math.random() * 0.12)
        band.connect(crackle)
        crackle.connect(channel.gain)
        this.startNoise(false, band, Math.random(), 0.22)
        window.setTimeout(() => crackle.disconnect(), 400)
      }
      this.scheduleCrackle()
    }, 90 + Math.random() * 430)
  }

  private buildWind(destination: GainNode): void {
    const ctx = this.ctx
    if (!ctx) return
    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.value = 500
    band.Q.value = 0.55
    const air = ctx.createGain()
    air.gain.value = 0.9
    band.connect(air)
    air.connect(destination)
    this.startNoise(false, band)

    const panner = ctx.createStereoPanner()
    air.disconnect()
    air.connect(panner)
    panner.connect(destination)
    panner.pan.value = 0

    const sweep = ctx.createOscillator()
    sweep.frequency.value = 0.055
    const sweepAmount = ctx.createGain()
    sweepAmount.gain.value = 280
    sweep.connect(sweepAmount)
    sweepAmount.connect(band.frequency)
    sweep.start()

    const panLfo = ctx.createOscillator()
    panLfo.frequency.value = 0.035
    const panAmount = ctx.createGain()
    panAmount.gain.value = 0.45
    panLfo.connect(panAmount)
    panAmount.connect(panner.pan)
    panLfo.start()

    const swell = ctx.createOscillator()
    swell.frequency.value = 0.08
    const swellAmount = ctx.createGain()
    swellAmount.gain.value = 0.22
    swell.connect(swellAmount)
    swellAmount.connect(air.gain)
    swell.start()
  }

  playChime(): void {
    try {
      const context = this.ensureContext()
      this.maybeResume()
      if (context.state !== 'running') return
      const now = context.currentTime + 0.03
      const notes = [523.25, 659.25, 783.99, 1046.5]
      notes.forEach((frequency, index) => {
        const osc = context.createOscillator()
        osc.type = 'sine'
        osc.frequency.value = frequency
        const partial = context.createOscillator()
        partial.type = 'sine'
        partial.frequency.value = frequency * 2
        const gain = context.createGain()
        const start = now + index * 0.16
        gain.gain.setValueAtTime(0.0001, start)
        gain.gain.exponentialRampToValueAtTime(0.055, start + 0.03)
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.7)
        const partialGain = context.createGain()
        partialGain.gain.value = 0.16
        osc.connect(gain)
        partial.connect(partialGain)
        partialGain.connect(gain)
        gain.connect(context.destination)
        osc.start(start)
        osc.stop(start + 2)
        partial.start(start)
        partial.stop(start + 2)
      })
    } catch {
      // Audio is a progressive enhancement; the visual completion still works.
    }
  }

  stopAll(): void {
    const ctx = this.ctx
    this.channels.forEach((channel, id) => {
      this.volumes[id] = 0
      if (ctx) smoothGain(channel.gain.gain, 0, ctx.currentTime, 0.18)
    })
  }
}

let engine: AmbientEngine | null = null

export function getAmbientEngine(): AmbientEngine {
  if (!engine) engine = new AmbientEngine()
  return engine
}
