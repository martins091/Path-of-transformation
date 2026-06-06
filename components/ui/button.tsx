import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-xl border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-300 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/50 focus-visible:ring-offset-2 active:not-aria-[haspopup]:scale-95 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-gradient-to-r from-[#FFB703] to-[#FFD44D] text-[#0A0705] hover:shadow-lg hover:shadow-[#FFB703]/25 hover:scale-105 active:scale-95 font-bold shadow-md',
        primary: 'bg-gradient-to-r from-[#D4A574] to-[#FFB703] text-[#0A0705] hover:shadow-lg hover:shadow-[#D4A574]/25 hover:scale-105 active:scale-95 font-bold shadow-md',
        outline: 'border-2 border-[#D4A574] bg-transparent text-[#D4A574] hover:bg-[#D4A574]/10 hover:border-[#FFB703] hover:text-[#FFB703] transition-all',
        secondary: 'bg-[#2A1E18] text-[#FDF8F5] hover:bg-[#3D2B1A] hover:scale-105 active:scale-95 border border-[#D4A574]/20',
        ghost: 'hover:bg-[#D4A574]/10 hover:text-[#D4A574] aria-expanded:bg-[#D4A574]/10 aria-expanded:text-[#D4A574] transition-all',
        destructive: 'bg-[#E07A5F]/10 text-[#E07A5F] hover:bg-[#E07A5F]/20 hover:scale-105 active:scale-95 border border-[#E07A5F]/30',
        link: 'text-[#D4A574] underline-offset-4 hover:text-[#FFB703] hover:underline transition-colors',
        success: 'bg-gradient-to-r from-[#34D399] to-[#10B981] text-white hover:shadow-lg hover:shadow-[#34D399]/25 hover:scale-105 active:scale-95 font-bold shadow-md',
      },
      size: {
        default: 'h-9 gap-2 px-4 py-2 text-sm rounded-xl has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3',
        xs: "h-7 gap-1.5 rounded-lg px-3 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-xl px-3.5 text-sm in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-11 gap-2.5 px-6 text-base rounded-xl has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3',
        xl: 'h-14 gap-3 px-8 text-lg rounded-2xl has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4',
        icon: 'size-9 rounded-xl',
        'icon-xs': "size-7 rounded-lg in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3.5",
        'icon-sm': 'size-8 rounded-xl in-data-[slot=button-group]:rounded-lg',
        'icon-lg': 'size-11 rounded-xl',
        'icon-xl': 'size-14 rounded-2xl',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

interface ButtonProps extends ButtonPrimitive.Props, VariantProps<typeof buttonVariants> {
  loading?: boolean
}

function Button({
  className,
  variant = 'default',
  size = 'default',
  loading = false,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          {children}
        </div>
      ) : (
        children
      )}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }