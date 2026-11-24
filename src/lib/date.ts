export interface Moment {
  greeting: string
  message: string
  phase: string
  icon: 'sunrise' | 'sun' | 'sunset' | 'moon'
}

export function getMoment(date: Date): Moment {
  const hour = date.getHours()
  if (hour >= 5 && hour < 12) {
    return {
      greeting: 'Buenos días',
      message: 'La mañana está por delante. Elige una sola cosa.',
      phase: 'Mañana',
      icon: 'sunrise',
    }
  }
  if (hour >= 12 && hour < 18) {
    return {
      greeting: 'Buenas tardes',
      message: 'La tarde pide ritmo, no prisa.',
      phase: 'Tarde',
      icon: 'sun',
    }
  }
  if (hour >= 18 && hour < 23) {
    return {
      greeting: 'Buenas noches',
      message: 'Baja el volumen. Cierra lo que puedas.',
      phase: 'Noche',
      icon: 'sunset',
    }
  }
  return {
    greeting: 'Buenas noches',
    message: 'A estas horas, el silencio también trabaja.',
    phase: 'Madrugada',
    icon: 'moon',
  }
}

export function formatTime(date: Date): { main: string; seconds: string } {
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return { main: `${hour}:${minute}`, seconds }
}

export function formatDate(date: Date): string {
  const text = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date)
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function formatClockLetter(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)
}

export function dayProgress(date: Date): number {
  const minutes = date.getHours() * 60 + date.getMinutes()
  return Math.min(100, Math.max(0, (minutes / 1440) * 100))
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.ceil(seconds))
  const minutes = Math.floor(safe / 60)
  const rest = safe % 60
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`
}
