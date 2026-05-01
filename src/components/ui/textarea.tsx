import * as React from 'react'
import { cn } from '@/lib/utils'

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      className={cn(
        'flex min-h-[120px] w-full rounded-lg border border-sand/25 bg-white-light/5 px-4 py-3 font-inter text-base text-white-light placeholder:text-sand/40 focus:outline-none focus:border-gold/60 focus:bg-white-light/8 focus:ring-1 focus:ring-gold/25 transition-all resize-none disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      ref={ref}
      {...props}
    />
  )
)
Textarea.displayName = 'Textarea'
