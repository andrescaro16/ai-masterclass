import { NextRequest, NextResponse } from 'next/server'
import { saveFormResponse } from '@/lib/insforge'
import type { FormAnswers } from '@/types/form'

export async function POST(req: NextRequest) {
  let body: { answers: FormAnswers; permite_usar_respuestas: boolean }

  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Payload inválido' }, { status: 400 })
  }

  const { answers, permite_usar_respuestas } = body

  if (!answers?.q01_nombre) {
    return NextResponse.json(
      { error: 'El nombre es requerido' },
      { status: 400 }
    )
  }

  try {
    const data = await saveFormResponse({ answers, permite_usar_respuestas })
    return NextResponse.json({ success: true, id: data?.[0]?.id }, { status: 201 })
  } catch (err) {
    console.error('[submit-form] Error:', err)
    return NextResponse.json(
      { error: 'Error al guardar las respuestas. Intenta de nuevo.' },
      { status: 500 }
    )
  }
}
