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
        'relative overflow-hidden bg-[#E9E1D3]',
        containerClassName,
      )}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,rgba(184,142,40,0.16)_0%,rgba(242,236,225,1)_72%)] p-6 text-center"
        >
          <span className="font-display text-4xl font-semibold tracking-wider text-[#9D761B]">
            Ω
          </span>
          <span className="text-xs tracking-wide text-[#5C554B]">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <>
          {!isLoaded ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(135deg,#F2ECE1_0%,#E9E1D3_50%,#F2ECE1_100%)]"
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
