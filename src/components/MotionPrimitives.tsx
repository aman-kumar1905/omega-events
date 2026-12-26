import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { LUXURY_EASE } from '@/lib/motion'

interface LuxuryRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  yOffset?: number
}

/**
 * Restrained GPU-composited scroll reveal (transform + opacity only).
 * Automatically collapses motion when prefers-reduced-motion is enabled.
 * Never wrap the above-the-fold Hero LCP in this component.
 */
export function LuxuryReveal({
  children,
  className,
  delay = 0,
  yOffset = 20,
}: LuxuryRevealProps) {
  const shouldReduce = useReducedMotion()

  if (shouldReduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.55,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
