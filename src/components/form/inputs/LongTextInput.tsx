'use client'

import { useFormStore } from '@/store/formStore'
import type { Question } from '@/types/form'
import { Textarea } from '@/components/ui/textarea'
import { useEffect, useRef } from 'react'

interface Props {
  question: Question
}

export function LongTextInput({ question }: Props) {
  const { answers, setAnswer } = useFormStore()
  const value = (answers[question.id] as string) ?? ''
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => ref.current?.focus(), 350)
    return () => clearTimeout(timer)
  }, [question.id])

  const autoResize = () => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }

  return (
    <Textarea
      ref={ref}
      value={value}
      placeholder={question.placeholder}
      onChange={(e) => {
        setAnswer(question.id, e.target.value)
        autoResize()
      }}
      onInput={autoResize}
      className="text-base min-h-[140px]"
    />
  )
}
