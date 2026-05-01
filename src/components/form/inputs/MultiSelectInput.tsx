'use client'

import { useState } from 'react'
import { useFormStore } from '@/store/formStore'
import type { Question } from '@/types/form'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

interface Props {
  question: Question
}

export function MultiSelectInput({ question }: Props) {
  const { answers, setAnswer } = useFormStore()
  const selected = (answers[question.id] as string[]) ?? []
  const [otherText, setOtherText] = useState(
    (answers[`${question.id}_other`] as string) ?? ''
  )

  const toggle = (option: string) => {
    const next = selected.includes(option)
      ? selected.filter((s) => s !== option)
      : [...selected, option]
    setAnswer(question.id, next)
  }

  const toggleOther = () => {
    if (selected.includes('Otro / Otra')) {
      const next = selected.filter((s) => s !== 'Otro / Otra')
      setAnswer(question.id, next)
      setOtherText('')
      setAnswer(`${question.id}_other`, '')
    } else {
      setAnswer(question.id, [...selected, 'Otro / Otra'])
    }
  }

  const allOptions = question.options ?? []

  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-xs text-sand/60 mb-1 tracking-wide uppercase">
        Puedes elegir varias opciones
      </p>

      {allOptions.map((option) => {
        const isSelected = selected.includes(option)
        return (
          <button
            key={option}
            type="button"
            onClick={() => toggle(option)}
            className={cn(
              'flex items-center gap-3 px-5 py-3.5 rounded-lg border text-left font-inter text-sm md:text-base transition-all',
              isSelected
                ? 'border-gold/80 bg-gold/12 text-white-light'
                : 'border-sand/20 bg-white-light/3 text-sand hover:border-gold/40 hover:bg-white-light/6 hover:text-white-light'
            )}
          >
            <span
              className={cn(
                'w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all',
                isSelected ? 'border-gold bg-gold' : 'border-sand/40 bg-transparent'
              )}
            >
              {isSelected && <Check className="w-2.5 h-2.5 text-obsidian" strokeWidth={3} />}
            </span>
            {option}
          </button>
        )
      })}

      {question.allowOther && (
        <>
          <button
            type="button"
            onClick={toggleOther}
            className={cn(
              'flex items-center gap-3 px-5 py-3.5 rounded-lg border text-left font-inter text-sm md:text-base transition-all',
              selected.includes('Otro / Otra')
                ? 'border-gold/80 bg-gold/12 text-white-light'
                : 'border-sand/20 bg-white-light/3 text-sand hover:border-gold/40 hover:bg-white-light/6 hover:text-white-light'
            )}
          >
            <span
              className={cn(
                'w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all',
                selected.includes('Otro / Otra')
                  ? 'border-gold bg-gold'
                  : 'border-sand/40 bg-transparent'
              )}
            >
              {selected.includes('Otro / Otra') && (
                <Check className="w-2.5 h-2.5 text-obsidian" strokeWidth={3} />
              )}
            </span>
            Otro / Otra
          </button>
          {selected.includes('Otro / Otra') && (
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
