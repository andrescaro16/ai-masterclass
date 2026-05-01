'use client'

import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight, Send, Loader2 } from 'lucide-react'

interface Props {
  onBack: () => void
  onNext: () => void
  isFirstStep: boolean
  isLastStep: boolean
  canAdvance: boolean
  isSubmitting: boolean
}

export function NavigationButtons({
  onBack,
  onNext,
  isFirstStep,
  isLastStep,
  canAdvance,
  isSubmitting,
}: Props) {
  return (
    <div className="flex items-center justify-between mt-8">
      <Button
        variant="ghost"
        onClick={onBack}
        disabled={isFirstStep || isSubmitting}
        className="gap-2 text-sand/70 hover:text-sand"
      >
        <ArrowLeft className="w-4 h-4" />
        Atrás
      </Button>

      <Button
        onClick={onNext}
        disabled={!canAdvance || isSubmitting}
        size="lg"
        className="gap-2 min-w-[160px]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Enviando...
          </>
        ) : isLastStep ? (
          <>
            Enviar
            <Send className="w-4 h-4" />
          </>
        ) : (
          <>
            Siguiente
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </Button>
    </div>
  )
}
