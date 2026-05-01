import { useFormStore } from '@/store/formStore'
import { QUESTIONS } from '@/lib/questions'

export function useFormNavigation() {
  const {
    currentStep,
    nextStep,
    prevStep,
    submitForm,
    answers,
    isSubmitting,
    submitError,
  } = useFormStore()

  const currentQuestion = QUESTIONS.find((q) => q.step === currentStep)
  const isFirstStep = currentStep === 1
  const isLastStep = currentStep === QUESTIONS.length

  const canAdvance = currentQuestion
    ? !currentQuestion.required ||
      (Array.isArray(answers[currentQuestion.id])
        ? (answers[currentQuestion.id] as string[]).length > 0
        : Boolean(answers[currentQuestion.id]))
    : false

  const handleNext = () => {
    if (isLastStep) {
      submitForm()
    } else {
      nextStep()
    }
  }

  return {
    currentQuestion,
    isFirstStep,
    isLastStep,
    canAdvance,
    handleNext,
    handleBack: prevStep,
    totalSteps: QUESTIONS.length,
    currentStep,
    isSubmitting,
    submitError,
  }
}
