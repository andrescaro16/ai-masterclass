'use client'

import { Progress } from '@/components/ui/progress'
import { QUESTIONS } from '@/lib/questions'

interface Props {
  currentStep: number
}

export function ProgressBar({ currentStep }: Props) {
  const total = QUESTIONS.length
  const currentQuestion = QUESTIONS.find((q) => q.step === currentStep)

  return (
    <div className="w-full px-6 py-4 bg-obsidian/90 backdrop-blur-sm sticky top-0 z-10 border-b border-white-light/5">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs text-sand/60 uppercase tracking-widest">
            {currentQuestion?.section ?? 'Diagnóstico'}
          </span>
          <span className="font-mono text-xs text-amber">
            {String(currentStep).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <Progress value={currentStep} max={total} />
      </div>
    </div>
  )
}
