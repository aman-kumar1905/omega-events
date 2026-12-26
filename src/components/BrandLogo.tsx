import { useId } from 'react'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  /** Optional future client logo file URL (PNG/SVG) to replace the inline vector emblem + wordmark. */
  logoSrc?: string
  variant?: 'navbar' | 'footer'
  className?: string
}

/**
 * Razor-sharp Champagne Gold (#D4AF37) vector SVG emblem + editorial wordmark
 * for "OMEGA — Event Management Co."
 * Swap by passing `logoSrc` once the client provides their final transparent logo file.
 */
export function BrandLogo({
  logoSrc,
  variant = 'navbar',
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

  return (
    <span className={cn('inline-flex items-center gap-3.5 select-none', className)}>
      {/* Architectural Champagne Gold Ω Emblem */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        width={isFooter ? 48 : 42}
        height={isFooter ? 48 : 42}
        fill="none"
        aria-hidden="true"
        className={cn(
          'shrink-0',
          isFooter ? 'size-12' : 'size-10 sm:size-[42px]',
        )}
      >
        <defs>
          <linearGradient id={gradientId} x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0D882" />
            <stop offset="48%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#A9821E" />
          </linearGradient>
        </defs>

        {/* Deep obsidian tile */}
        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="3"
          fill="#0B0B0E"
          stroke={`url(#${gradientId})`}
          strokeOpacity="0.48"
          strokeWidth="1.2"
        />

        {/* Delicate inner architectural hairline frame */}
        <rect
          x="5.5"
          y="5.5"
          width="37"
          height="37"
          rx="1.5"
          stroke="#D4AF37"
          strokeOpacity="0.24"
          strokeWidth="0.75"
        />

        {/* Corner precision ticks */}
        <path d="M5.5 9.5V5.5H9.5" stroke="#D4AF37" strokeWidth="1.1" strokeOpacity="0.85" />
        <path d="M38.5 5.5H42.5V9.5" stroke="#D4AF37" strokeWidth="1.1" strokeOpacity="0.85" />
        <path d="M5.5 38.5V42.5H9.5" stroke="#D4AF37" strokeWidth="1.1" strokeOpacity="0.85" />
        <path d="M38.5 42.5H42.5V38.5" stroke="#D4AF37" strokeWidth="1.1" strokeOpacity="0.85" />

        {/* Sculptural Omega Arch with refined serif feet */}
        <path
          d="M11.5 35.25H19.4V33.1C16.25 30.8 14.3 26.8 14.3 22.35C14.3 15.85 18.65 11.2 24 11.2C29.35 11.2 33.7 15.85 33.7 22.35C33.7 26.8 31.75 30.8 28.6 33.1V35.25H36.5"
          stroke={`url(#${gradientId})`}
          strokeWidth="2.35"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Serif end caps */}
        <path
          d="M11.5 33.4V36.4M20.3 33.1V35.25M27.7 33.1V35.25M36.5 33.4V36.4"
          stroke={`url(#${gradientId})`}
          strokeWidth="1.25"
          strokeLinecap="square"
        />

        {/* Subtle diamond beacon inside arch crown */}
        <path
          d="M24 27.6L25.8 29.8L24 32L22.2 29.8L24 27.6Z"
          fill="#D4AF37"
          fillOpacity="0.95"
        />
      </svg>

      {/* Editorial Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-semibold tracking-[0.22em] text-[#F7F3EB]',
            isFooter ? 'text-2xl sm:text-[26px]' : 'text-[21px] sm:text-[23px]',
          )}
        >
          OMEGA
        </span>
        <span className="mt-1.5 flex items-center gap-2">
          <span className="hidden h-px w-3 bg-[#D4AF37]/80 sm:inline-block" aria-hidden="true" />
          <span
            className={cn(
              'font-sans font-medium tracking-[0.16em] text-[#D4AF37] whitespace-nowrap',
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
