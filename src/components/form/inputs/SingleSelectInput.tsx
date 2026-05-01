'use client'

import { useState } from 'react'
import { useFormStore } from '@/store/formStore'
import type { Question } from '@/types/form'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface Props {
  question: Question
  onSelect?: () => void
}

export function SingleSelectInput({ question, onSelect }: Props) {
  const { answers, setAnswer } = useFormStore()
  const selected = (answers[question.id] as string) ?? ''
  const [otherText, setOtherText] = useState(
    (answers[`${question.id}_other`] as string) ?? ''
  )

  const handleSelect = (option: string) => {
    setAnswer(question.id, option)
    if (option !== 'Otro / Otra') {
      setOtherText('')
      setAnswer(`${question.id}_other`, '')
      if (onSelect) setTimeout(onSelect, 300)
    }
  }

  const allOptions = question.options ?? []

  return (
    <div className="flex flex-col gap-2">
      {allOptions.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => handleSelect(option)}
          className={cn(
            'flex items-center gap-3 px-5 py-3.5 rounded-lg border text-left font-inter text-sm md:text-base transition-all',
            selected === option
              ? 'border-gold/80 bg-gold/12 text-white-light'
              : 'border-sand/20 bg-white-light/3 text-sand hover:border-gold/40 hover:bg-white-light/6 hover:text-white-light'
          )}
        >
          <span
            className={cn(
              'w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all',
              selected === option
                ? 'border-gold bg-gold'
                : 'border-sand/40'
            )}
          />
          {option}
        </button>
      ))}

      {question.allowOther && (
        <>
          <button
            type="button"
            onClick={() => handleSelect('Otro / Otra')}
            className={cn(
              'flex items-center gap-3 px-5 py-3.5 rounded-lg border text-left font-inter text-sm md:text-base transition-all',
              selected === 'Otro / Otra'
                ? 'border-gold/80 bg-gold/12 text-white-light'
                : 'border-sand/20 bg-white-light/3 text-sand hover:border-gold/40 hover:bg-white-light/6 hover:text-white-light'
            )}
          >
            <span
              className={cn(
                'w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all',
                selected === 'Otro / Otra' ? 'border-gold bg-gold' : 'border-sand/40'
              )}
            />
            Otro / Otra
          </button>
          {selected === 'Otro / Otra' && (
            <Input
              value={otherText}
              onChange={(e) => {
                setOtherText(e.target.value)
                setAnswer(`${question.id}_other`, e.target.value)
              }}
              placeholder="Especifica aquí..."
              className="mt-1"
              autoFocus
            />
          )}
        </>
      )}
    </div>
  )
}
