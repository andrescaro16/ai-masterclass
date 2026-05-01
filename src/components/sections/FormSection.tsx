'use client'

import { AnimatePresence } from 'framer-motion'
import { useFormStore } from '@/store/formStore'
import { useFormNavigation } from '@/hooks/useFormNavigation'
import { ProgressBar } from '@/components/form/ProgressBar'
import { AnimatedQuestion } from '@/components/form/AnimatedQuestion'
import { QuestionRenderer } from '@/components/form/QuestionRenderer'
import { NavigationButtons } from '@/components/form/NavigationButtons'
import { AlertCircle, Check } from 'lucide-react'

export function FormSection() {
  const { direction, answers, setAnswer } = useFormStore()
  const {
    currentQuestion,
    isFirstStep,
    isLastStep,
    canAdvance,
    handleNext,
    handleBack,
    currentStep,
    totalSteps,
    isSubmitting,
    submitError,
  } = useFormNavigation()

  const authChecked = (answers.permite_usar_respuestas as boolean) ?? false

  if (!currentQuestion) return null

  return (
    <div className="min-h-screen bg-obsidian flex flex-col">
      <ProgressBar currentStep={currentStep} />

      <div className="flex-1 flex flex-col justify-center px-6 py-10">
        <div className="max-w-2xl mx-auto w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <AnimatedQuestion step={currentStep} direction={direction}>
              {/* Step number */}
              <div className="mb-6">
                <span className="font-mono text-6xl md:text-7xl font-medium text-amber/20 leading-none select-none">
                  {String(currentStep).padStart(2, '0')}
                </span>
              </div>

              {/* Question label */}
              <h2 className="font-garamond text-3xl md:text-4xl text-white-light leading-snug mb-3 text-balance">
                {currentQuestion.label}
              </h2>

              {/* Help text */}
              {currentQuestion.helpText && (
                <p className="font-inter text-sand/60 text-sm leading-relaxed mb-6 max-w-xl">
                  {currentQuestion.helpText}
                </p>
              )}

              {!currentQuestion.helpText && <div className="mb-6" />}

              {/* Input */}
              <QuestionRenderer question={currentQuestion} onNext={handleNext} />

              {/* Authorization checkbox on last step */}
              {isLastStep && (
                <label className="flex items-start gap-3 mt-8 cursor-pointer group">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={authChecked}
                    onClick={() => setAnswer('permite_usar_respuestas', !authChecked)}
                    className="mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all border-sand/40 hover:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/30"
                    style={{
                      backgroundColor: authChecked ? '#C9A45C' : 'transparent',
                      borderColor: authChecked ? '#C9A45C' : undefined,
                    }}
                  >
                    {authChecked && (
                      <Check className="w-3 h-3 text-obsidian" strokeWidth={3} />
                    )}
                  </button>
                  <span className="font-inter text-sand/70 text-sm leading-relaxed group-hover:text-sand/90 transition-colors">
                    Acepto que Andrés pueda usar mis respuestas de forma anónima como
                    ejemplo durante la clase.
                  </span>
                </label>
              )}

              {/* Error message */}
              {submitError && (
                <div className="flex items-center gap-2 mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <p className="font-inter text-red-400 text-sm">{submitError}</p>
                </div>
              )}
            </AnimatedQuestion>
          </AnimatePresence>

          <NavigationButtons
            onBack={handleBack}
            onNext={handleNext}
            isFirstStep={isFirstStep}
            isLastStep={isLastStep}
            canAdvance={canAdvance}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  )
}
