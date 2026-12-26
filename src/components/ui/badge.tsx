import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default:
          'border border-[rgba(184,142,40,0.34)] bg-[#B88E28]/10 text-[#9D761B]',
        dark:
          'border border-[rgba(212,175,55,0.38)] bg-[#16151C]/88 text-[#FAF7F2] backdrop-blur-sm',
        outline:
          'border border-[rgba(26,23,20,0.16)] bg-transparent text-[#5C554B]',
        solid:
          'bg-[#FAF7F2]/94 text-[#1A1714] border border-[rgba(184,142,40,0.3)] shadow-sm backdrop-blur-sm',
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
