import { useState } from 'react'
import { cn } from '@/lib/utils'

interface SafeImageProps {
  src: string
  alt: string
  className?: string
  containerClassName?: string
  loading?: 'eager' | 'lazy'
  fetchPriority?: 'high' | 'low' | 'auto'
  fallbackLabel?: string
}

/**
 * Renders an image inside a locked dark-surface frame with a graceful
 * obsidian-and-gold architectural fallback so broken image icons never appear.
 */
export function SafeImage({
  src,
  alt,
  className,
  containerClassName,
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackLabel = 'Omega Events Production',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#141419]',
        containerClassName,
      )}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.14)_0%,rgba(20,20,25,1)_68%)] p-6 text-center"
        >
          <span className="font-display text-4xl font-semibold tracking-wider text-[#D4AF37]/80">
            Ω
          </span>
          <span className="text-xs tracking-wide text-[#B3AEA4]">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <>
          {!isLoaded ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(135deg,#141419_0%,#1C1C24_50%,#141419_100%)]"
            />
          ) : null}
          <img
            src={src}
            alt={alt}
            loading={loading}
            fetchPriority={fetchPriority}
            decoding={loading === 'eager' ? 'sync' : 'async'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={cn(
              'size-full object-cover transition-opacity duration-300',
              isLoaded ? 'opacity-100' : 'opacity-0',
              className,
            )}
          />
        </>
      )}
    </div>
  )
}
