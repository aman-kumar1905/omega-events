import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#D4AF37] text-[#0B0B0E] font-semibold hover:bg-[#E5C558] active:bg-[#C49F2C]',
        outline:
          'border border-[rgba(212,175,55,0.35)] bg-transparent text-[#F7F3EB] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10',
        secondary:
          'border border-[rgba(247,243,235,0.14)] bg-[#1C1C24] text-[#F7F3EB] hover:border-[rgba(212,175,55,0.45)] hover:bg-[#23232D]',
        ghost:
          'bg-transparent text-[#B3AEA4] hover:bg-[#1C1C24] hover:text-[#F7F3EB]',
        link:
          'text-[#D4AF37] underline-offset-4 hover:text-[#E5C558] hover:underline p-0 h-auto',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 px-3.5 text-xs',
        lg: 'h-12 px-7 text-sm tracking-wide',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button }
