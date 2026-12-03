import type { SVGProps } from 'react'
import { cn } from '@/lib/cn'

type IconWeight = 'regular' | 'duotone'

type IconTone =
  | 'primary'
  | 'muted'
  | 'warning'
  | 'success'
  | 'secondary'
  | 'error'

export const ICON_MANIFEST = {
  'globe-regular': { weight: 'regular', tone: 'primary' },
  'caret-down-regular': { weight: 'regular', tone: 'muted' },
  'plus-regular': { weight: 'regular', tone: 'primary' },
  'minus-regular': { weight: 'regular', tone: 'primary' },
  'backpack-regular': { weight: 'regular', tone: 'muted' },
  'shield-check-duotone': { weight: 'duotone', tone: 'primary' },
  'lock-simple-duotone': { weight: 'duotone', tone: 'primary' },
  'eye-slash-duotone': { weight: 'duotone', tone: 'primary' },
  'users-three-duotone': { weight: 'duotone', tone: 'primary' },
  'user-check-duotone': { weight: 'duotone', tone: 'primary' },
  'user-duotone': { weight: 'duotone', tone: 'primary' },
  'car-profile-duotone': { weight: 'duotone', tone: 'primary' },
  'map-pin-line-duotone': { weight: 'duotone', tone: 'primary' },
  'device-mobile-duotone': { weight: 'duotone', tone: 'primary' },
  'globe-duotone': { weight: 'duotone', tone: 'primary' },
  'clock-countdown-duotone': { weight: 'duotone', tone: 'warning' },
  'bell-ringing-duotone': { weight: 'duotone', tone: 'warning' },
  'check-circle-duotone': { weight: 'duotone', tone: 'success' },
  'heart-duotone': { weight: 'duotone', tone: 'secondary' },
  'chat-circle-slash-duotone': { weight: 'duotone', tone: 'secondary' },
  'info-duotone': { weight: 'duotone', tone: 'error' },
  'trash-duotone': { weight: 'duotone', tone: 'error' },
} as const satisfies Record<string, { weight: IconWeight; tone: IconTone }>

export type IconName = keyof typeof ICON_MANIFEST

const TONE_CLASS: Record<IconTone, string> = {
  primary: 'text-primary',
  muted: 'text-on-surface-variant',
  warning: 'text-warning',
  success: 'text-success',
  secondary: 'text-secondary',
  error: 'text-error',
}

const coloredModules = import.meta.glob(
  '../../../public/icons/colored/*.svg',
  { eager: true, query: '?raw', import: 'default' },
) as Record<string, string>

const currentColorModules = import.meta.glob(
  '../../../public/icons/currentColor/*.svg',
  { eager: true, query: '?raw', import: 'default' },
) as Record<string, string>

function indexByIconName(modules: Record<string, string>): Record<string, string> {
  const indexed: Record<string, string> = {}

  for (const [path, raw] of Object.entries(modules)) {
    const file = path.split('/').pop()

    if (!file) {
      continue
    }

    indexed[file.replace(/^ph-/, '').replace(/\.svg$/, '')] = raw
  }

  return indexed
}

const coloredIcons = indexByIconName(coloredModules)
const currentColorIcons = indexByIconName(currentColorModules)

function inlineSvg(raw: string, className: string): string {
  return raw
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(
      '<svg ',
      `<svg class="${className}" aria-hidden="true" focusable="false" `,
    )
}

export interface FamiroIconProps {
  name: IconName
  className?: string
  label?: string
  decorative?: boolean
}

export function FamiroIcon({
  name,
  className,
  label,
  decorative,
}: FamiroIconProps) {
  const colored = coloredIcons[name]
  const currentColor = currentColorIcons[name]
  const isDecorative = decorative ?? !label

  if (!colored || !currentColor) {
    if (import.meta.env.DEV) {
      console.warn(`[FamiroIcon] Missing SVG asset for icon "${name}"`)
    }

    return null
  }

  const spec = ICON_MANIFEST[name]

  return (
    <span
      aria-hidden={isDecorative ? true : undefined}
      aria-label={isDecorative ? undefined : label}
      role={isDecorative ? undefined : 'img'}
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        className ?? 'h-5 w-5',
      )}
    >
      <span
        className="contents dark:hidden"
        dangerouslySetInnerHTML={{
          __html: inlineSvg(colored, 'h-full w-full'),
        }}
      />
      <span
        className={cn('hidden dark:contents', TONE_CLASS[spec.tone])}
        dangerouslySetInnerHTML={{
          __html: inlineSvg(currentColor, 'h-full w-full'),
        }}
      />
    </span>
  )
}

const SUN_PATH =
  'M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z'

const MOON_PATH =
  'M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z'

type GlyphProps = Omit<SVGProps<SVGSVGElement>, 'children'>

export function SunGlyph({ className, ...props }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn('h-5 w-5', className)}
      {...props}
    >
      <path d={SUN_PATH} />
    </svg>
  )
}

export function MoonGlyph({ className, ...props }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn('h-5 w-5', className)}
      {...props}
    >
      <path d={MOON_PATH} />
    </svg>
  )
}
