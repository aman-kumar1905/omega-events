import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88E28] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#D4AF37] text-[#16151C] font-semibold hover:bg-[#E5C558] active:bg-[#C49F2C] shadow-[0_2px_12px_rgba(184,142,40,0.18)]',
        dark:
          'bg-[#16151C] text-[#FAF7F2] font-semibold hover:bg-[#272531] active:bg-[#121117]',
        outline:
          'border border-[rgba(212,175,55,0.45)] bg-transparent text-[#FAF7F2] hover:border-[#D4AF37] hover:bg-[#D4AF37]/12',
        outlineLight:
          'border border-[rgba(184,142,40,0.48)] bg-transparent text-[#1A1714] font-medium hover:border-[#9D761B] hover:bg-[#B88E28]/10',
        secondary:
          'border border-[rgba(26,23,20,0.14)] bg-[#F2ECE1] text-[#1A1714] hover:border-[rgba(184,142,40,0.5)] hover:bg-[#EAE1D2]',
        ghost:
          'bg-transparent text-[#C6BFB3] hover:bg-[#211F2A] hover:text-[#FAF7F2]',
        ghostLight:
          'bg-transparent text-[#5C554B] hover:bg-[#F2ECE1] hover:text-[#1A1714]',
        link:
          'text-[#9D761B] underline-offset-4 hover:text-[#1A1714] hover:underline p-0 h-auto',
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
