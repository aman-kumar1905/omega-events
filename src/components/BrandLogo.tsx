import { useId } from 'react'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  /** Optional future client logo file URL (PNG/SVG) to replace the inline vector emblem + wordmark. */
  logoSrc?: string
  variant?: 'navbar' | 'footer'
  /** "dark" renders Luminous Gold + Ivory for Midnight surfaces; "light" renders Antique Gold + Espresso for Ivory surfaces. */
  tone?: 'dark' | 'light'
  className?: string
}

export function BrandLogo({
  logoSrc,
  variant = 'navbar',
  tone = 'dark',
  className,
}: BrandLogoProps) {
  const gradientId = useId()

  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt="Omega Event Management Co."
        className={cn(
          'w-auto object-contain',
          variant === 'footer' ? 'h-12' : 'h-10',
          className,
        )}
      />
    )
  }

  const isFooter = variant === 'footer'
  const isLight = tone === 'light'

  const gradStart = isLight ? '#C99E30' : '#F0D882'
  const gradMid = isLight ? '#A87F1E' : '#D4AF37'
  const gradEnd = isLight ? '#825F11' : '#A9821E'
  const tileFill = isLight ? '#FAF7F2' : '#16151C'
  const accentStroke = isLight ? '#B88E28' : '#D4AF37'

  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        width={isFooter ? 48 : 40}
        height={isFooter ? 48 : 40}
        fill="none"
        aria-hidden="true"
        className={cn('shrink-0', isFooter ? 'size-12' : 'size-10')}
      >
        <defs>
          <linearGradient id={gradientId} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={gradStart} />
            <stop offset="48%" stopColor={gradMid} />
            <stop offset="100%" stopColor={gradEnd} />
          </linearGradient>
        </defs>

        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="3"
          fill={tileFill}
          stroke={`url(#${gradientId})`}
          strokeOpacity={isLight ? '0.62' : '0.52'}
          strokeWidth="1.25"
        />

        <rect
          x="5.5"
          y="5.5"
          width="37"
          height="37"
          rx="1.5"
          stroke={accentStroke}
          strokeOpacity="0.28"
          strokeWidth="0.75"
        />

        <path d="M5.5 9.5V5.5H9.5" stroke={accentStroke} strokeWidth="1.1" strokeOpacity="0.88" />
        <path d="M38.5 5.5H42.5V9.5" stroke={accentStroke} strokeWidth="1.1" strokeOpacity="0.88" />
        <path d="M5.5 38.5V42.5H9.5" stroke={accentStroke} strokeWidth="1.1" strokeOpacity="0.88" />
        <path d="M38.5 42.5H42.5V38.5" stroke={accentStroke} strokeWidth="1.1" strokeOpacity="0.88" />

        <path
          d="M11.5 35.25H19.4V33.1C16.25 30.8 14.3 26.8 14.3 22.35C14.3 15.85 18.65 11.2 24 11.2C29.35 11.2 33.7 15.85 33.7 22.35C33.7 26.8 31.75 30.8 28.6 33.1V35.25H36.5"
          stroke={`url(#${gradientId})`}
          strokeWidth="2.35"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M11.5 33.4V36.4M20.3 33.1V35.25M27.7 33.1V35.25M36.5 33.4V36.4"
          stroke={`url(#${gradientId})`}
          strokeWidth="1.25"
          strokeLinecap="square"
        />
        <path
          d="M24 27.6L25.8 29.8L24 32L22.2 29.8L24 27.6Z"
          fill={accentStroke}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-semibold tracking-[0.22em] transition-colors',
            isLight ? 'text-[#1A1714]' : 'text-[#FAF7F2]',
            isFooter ? 'text-2xl sm:text-[26px]' : 'text-[20px] sm:text-[22px]',
          )}
        >
          OMEGA
        </span>
        <span className="mt-1.5 flex items-center gap-2">
          <span
            className={cn(
              'hidden h-px w-3 sm:inline-block',
              isLight ? 'bg-[#B88E28]' : 'bg-[#D4AF37]/80',
            )}
            aria-hidden="true"
          />
          <span
            className={cn(
              'font-sans font-medium tracking-[0.14em] whitespace-nowrap transition-colors',
              isLight ? 'text-[#9D761B]' : 'text-[#D4AF37]',
              isFooter ? 'text-[10.5px]' : 'text-[10px]',
            )}
          >
            Event Management Co.
          </span>
        </span>
      </span>
    </span>
  )
}
