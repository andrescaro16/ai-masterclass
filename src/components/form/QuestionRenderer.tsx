'use client'

import type { Question } from '@/types/form'
import { ShortTextInput } from './inputs/ShortTextInput'
import { LongTextInput } from './inputs/LongTextInput'
import { SingleSelectInput } from './inputs/SingleSelectInput'
import { MultiSelectInput } from './inputs/MultiSelectInput'

interface Props {
  question: Question
  onNext?: () => void
}

export function QuestionRenderer({ question, onNext }: Props) {
  switch (question.type) {
    case 'short_text':
      return <ShortTextInput question={question} onEnter={onNext} />
    case 'long_text':
      return <LongTextInput question={question} />
    case 'single_select':
      return <SingleSelectInput question={question} onSelect={onNext} />
    case 'multi_select':
      return <MultiSelectInput question={question} />
    default:
      return null
  }
}
