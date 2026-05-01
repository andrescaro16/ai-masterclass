export type QuestionType =
  | 'short_text'
  | 'long_text'
  | 'single_select'
  | 'multi_select'

export interface Question {
  id: string
  step: number
  type: QuestionType
  label: string
  placeholder?: string
  options?: string[]
  allowOther?: boolean
  required: boolean
  helpText?: string
  section: string
}

export interface FormAnswers {
  [key: string]: string | string[] | boolean | undefined
}

export type FormPhase = 'hero' | 'form' | 'thankyou'
