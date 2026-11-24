import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function iconProps({ size = 20, ...props }: IconProps): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
    ...props,
  }
}

export function PlayIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M9.5 6.6c0-.8.9-1.3 1.6-.9l7 4.5c.7.4.7 1.4 0 1.9l-7 4.5c-.7.4-1.6-.1-1.6-.9V6.6Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function PauseIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <rect x="7" y="5" width="3.6" height="14" rx="1.1" fill="currentColor" stroke="none" />
      <rect x="13.4" y="5" width="3.6" height="14" rx="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function ResetIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M4.6 10.3A7.5 7.5 0 1 1 5.4 15" />
      <path d="M4.4 5.3v5h5" />
    </svg>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="m5 12.4 4.2 4.2L19.2 6.6" />
    </svg>
  )
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="m6.5 6.5 11 11m0-11-11 11" />
    </svg>
  )
}

export function TrashIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M4.8 7.4h14.4M9.4 7.4V5.2h5.2v2.2M7.1 7.4l.8 11.1h8.2l.8-11.1" />
      <path d="M10.3 10.7v4.4m3.4-4.4v4.4" />
    </svg>
  )
}

export function UndoIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M9.4 7.6 5.6 11.4l3.8 3.8" />
      <path d="M5.9 11.4h7.5a4.8 4.8 0 0 1 0 9.6H9.8" />
    </svg>
  )
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="m6.5 9.3 5.5 5.4 5.5-5.4" />
    </svg>
  )
}

export function RainIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M7.4 14.3h9.2a3.3 3.3 0 0 0 .5-6.6 4.6 4.6 0 0 0-8.8-.6 3.6 3.6 0 0 0-.9 7.2Z" />
      <path d="m8.4 17.2-.8 2m4.4-2-.8 2m4.4-2-.8 2" />
    </svg>
  )
}

export function CafeIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M5 8.4h10.2v5.1a4.7 4.7 0 0 1-4.7 4.7H9.7A4.7 4.7 0 0 1 5 13.5V8.4Z" />
      <path d="M15.2 9.6h1.7a2.3 2.3 0 1 1 0 4.6h-1.7M8 4.8c-.5.8-.5 1.5 0 2.3m3.2-2.3c-.5.8-.5 1.5 0 2.3" />
      <path d="M4.2 20.2h12.4" />
    </svg>
  )
}

export function FireIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M12 20.2c3.1 0 5.4-2.1 5.4-5 0-2.5-1.5-4.1-2.8-5.4-.4 1.4-1.2 2.3-2.1 2.6.3-2.9-1.1-5.4-3.4-6.8.1 2.4-1.2 3.7-2.4 5.1a6.5 6.5 0 0 0-1.4 4.2c0 3.1 2.6 5.3 6.7 5.3Z" />
      <path d="M12 20.2c-1.5 0-2.5-1-2.5-2.3 0-1.2.8-2.1 2.5-3.5 1.7 1.5 2.5 2.4 2.5 3.6 0 1.2-1 2.2-2.5 2.2Z" />
    </svg>
  )
}

export function WindIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M3.5 8.4h9.2a2.6 2.6 0 1 0-2.5-3.3" />
      <path d="M3.5 12.2h13.7a2.8 2.8 0 1 1-2.7 3.5" />
      <path d="M3.5 16h6.2a2.4 2.4 0 1 1-2.3 3" />
    </svg>
  )
}

export function VolumeIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M4.5 9.6h3l4-3.4v11.6l-4-3.4h-3V9.6Z" />
      <path d="M14.6 9.2a4 4 0 0 1 0 5.6m2.2-7.8a6.8 6.8 0 0 1 0 10" />
    </svg>
  )
}

export function MuteIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M4.5 9.6h3l4-3.4v11.6l-4-3.4h-3V9.6Z" />
      <path d="m15 9.5 4.6 5m0-5-4.6 5" />
    </svg>
  )
}

export function PaletteIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M12 20.3a8.3 8.3 0 1 1 8.3-8.3c0 2.5-1.7 3.6-3.5 3.6h-1.4a2 2 0 0 0-1.5 3.3c.7.8.1 1.4-.8 1.4H12Z" />
      <circle cx="8.1" cy="10.2" r=".85" fill="currentColor" stroke="none" />
      <circle cx="11" cy="7.1" r=".85" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="8.4" r=".85" fill="currentColor" stroke="none" />
      <circle cx="7.9" cy="14.2" r=".85" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function SunIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6m10.2 10.2 1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </svg>
  )
}

export function SunriseIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M3.2 18.6h17.6M6.3 15.4a5.7 5.7 0 0 1 11.4 0" />
      <path d="M12 3.4v4.4m-2.2-2.2L12 3.4l2.2 2.2M3.2 22h17.6" />
    </svg>
  )
}

export function SunsetIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M3.2 18.6h17.6M6.3 15.4a5.7 5.7 0 0 1 11.4 0" />
      <path d="M12 7.8V3.4m-2.2 2.2L12 7.8l2.2-2.2M3.2 22h17.6" />
    </svg>
  )
}

export function MoonIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M19.4 14.6A7.8 7.8 0 0 1 9.4 4.6a7.8 7.8 0 1 0 10 10Z" />
    </svg>
  )
}

export function NoteIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M5.4 4.6h13.2v14.8H5.4z" />
      <path d="M8.5 8.6h7m-7 4h7m-7 4h4.2" />
    </svg>
  )
}

export function TargetIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <circle cx="12" cy="12" r="7.8" />
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2" />
    </svg>
  )
}

export function WaveIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M3.4 12h2.1l1.8-4.7 3 9.8 2.7-12 2.5 9.1 1.5-2.2h3.6" />
    </svg>
  )
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...iconProps(props)}>
      <path d="M7 17 17 7M8.4 7H17v8.6" />
    </svg>
  )
}

export function BrandMark({ size = 28, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden
      focusable="false"
      {...props}
    >
      <rect x="1.2" y="1.2" width="11.2" height="11.2" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <rect x="15.6" y="1.2" width="11.2" height="11.2" rx="3" fill="currentColor" />
      <rect x="1.2" y="15.6" width="11.2" height="11.2" rx="3" fill="currentColor" opacity=".32" />
      <rect x="15.6" y="15.6" width="11.2" height="11.2" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="21.2" cy="21.2" r="2.1" fill="currentColor" />
    </svg>
  )
}
