'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { FormAnswers, FormPhase } from '@/types/form'
import { QUESTIONS } from '@/lib/questions'

interface FormStore {
  phase: FormPhase
  currentStep: number
  direction: 1 | -1
  answers: FormAnswers
  isSubmitting: boolean
  submitError: string | null
  startForm: () => void
  nextStep: () => void
  prevStep: () => void
  setAnswer: (id: string, value: string | string[] | boolean) => void
  submitForm: () => Promise<void>
  reset: () => void
}

const initialState = {
  phase: 'hero' as FormPhase,
  currentStep: 1,
  direction: 1 as 1 | -1,
  answers: {} as FormAnswers,
  isSubmitting: false,
  submitError: null,
}

export const useFormStore = create<FormStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      startForm: () => set({ phase: 'form', currentStep: 1, direction: 1 }),

      nextStep: () => {
        const { currentStep } = get()
        if (currentStep < QUESTIONS.length) {
          set({ currentStep: currentStep + 1, direction: 1 })
        }
      },

      prevStep: () => {
        const { currentStep } = get()
        if (currentStep > 1) {
          set({ currentStep: currentStep - 1, direction: -1 })
        }
      },

      setAnswer: (id, value) =>
        set((state) => ({ answers: { ...state.answers, [id]: value } })),

      submitForm: async () => {
        set({ isSubmitting: true, submitError: null })
        try {
          const { answers } = get()
          const res = await fetch('/api/submit-form', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              answers,
              permite_usar_respuestas: answers.permite_usar_respuestas === true,
            }),
          })
          if (!res.ok) {
            const data = await res.json()
            throw new Error(data.error || 'Error al enviar el formulario')
          }
          set({ phase: 'thankyou', isSubmitting: false })
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.removeItem('ai-workshop-form')
          }
        } catch (err) {
          set({
            isSubmitting: false,
            submitError: err instanceof Error ? err.message : 'Error inesperado al enviar',
          })
        }
      },

      reset: () => set(initialState),
    }),
    {
      name: 'ai-workshop-form',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined'
          ? sessionStorage
          : { getItem: () => null, setItem: () => {}, removeItem: () => {} }
      ),
      partialize: (state) => ({
        currentStep: state.currentStep,
        answers: state.answers,
        phase: state.phase,
      }),
    }
  )
)
