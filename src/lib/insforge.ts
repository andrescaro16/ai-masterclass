import { createClient } from '@insforge/sdk'
import type { FormAnswers } from '@/types/form'

const insforge = createClient({
  baseUrl: process.env.INSFORGE_BASE_URL!,
  anonKey: process.env.INSFORGE_ANON_KEY!,
})

export interface FormSubmissionPayload {
  answers: FormAnswers
  permite_usar_respuestas: boolean
}

export async function saveFormResponse(payload: FormSubmissionPayload) {
  const { answers, permite_usar_respuestas } = payload

  const { data, error } = await insforge.database
    .from('form_responses')
    .insert({
      q01_nombre: (answers.q01_nombre as string) ?? '',
      answers,
      permite_usar_respuestas,
    })
    .select()

  if (error) throw new Error(error.message ?? 'Error al guardar en la base de datos')
  return data
}
