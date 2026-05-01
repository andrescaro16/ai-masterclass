'use client'

import { useFormStore } from '@/store/formStore'
import type { Question } from '@/types/form'
import { Input } from '@/components/ui/input'
import { useEffect, useRef } from 'react'

interface Props {
  question: Question
  onEnter?: () => void
}

export function ShortTextInput({ question, onEnter }: Props) {
  const { answers, setAnswer } = useFormStore()
  const value = (answers[question.id] as string) ?? ''
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 350)
    return () => clearTimeout(timer)
  }, [question.id])

  return (
    <Input
      ref={inputRef}
      value={value}
      placeholder={question.placeholder}
      onChange={(e) => setAnswer(question.id, e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && onEnter && value.trim()) onEnter()
      }}
      className="text-lg h-14"
    />
  )
}
