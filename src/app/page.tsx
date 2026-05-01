'use client'

import { useFormStore } from '@/store/formStore'
import { HeroSection } from '@/components/sections/HeroSection'
import { FormSection } from '@/components/sections/FormSection'
import { ThankYouSection } from '@/components/sections/ThankYouSection'

export default function DiagnosticPage() {
  const phase = useFormStore((s) => s.phase)

  if (phase === 'form') return <FormSection />
  if (phase === 'thankyou') return <ThankYouSection />
  return <HeroSection />
}
