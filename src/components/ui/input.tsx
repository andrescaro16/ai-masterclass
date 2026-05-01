import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        'flex h-12 w-full rounded-lg border border-sand/25 bg-white-light/5 px-4 py-2 font-inter text-base text-white-light placeholder:text-sand/40 focus:outline-none focus:border-gold/60 focus:bg-white-light/8 focus:ring-1 focus:ring-gold/25 transition-all disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      ref={ref}
      {...props}
    />
  )
)
Input.displayName = 'Input'
