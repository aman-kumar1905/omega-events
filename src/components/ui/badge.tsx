import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default:
          'border border-[rgba(212,175,55,0.3)] bg-[#D4AF37]/10 text-[#E5C558]',
        outline:
          'border border-[rgba(247,243,235,0.18)] bg-transparent text-[#B3AEA4]',
        solid:
          'bg-[#1C1C24] text-[#F7F3EB] border border-[rgba(212,175,55,0.18)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}
