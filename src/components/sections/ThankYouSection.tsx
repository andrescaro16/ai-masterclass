'use client'

import { useFormStore } from '@/store/formStore'
import { CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

export function ThankYouSection() {
  const answers = useFormStore((s) => s.answers)
  const nombre = (answers.q01_nombre as string)?.split(' ')[0] ?? ''

  return (
    <section className="min-h-screen bg-obsidian flex items-center justify-center relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold/6 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-xl mx-auto px-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl scale-150" />
            <CheckCircle2 className="relative w-20 h-20 text-gold" strokeWidth={1.5} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="font-garamond text-5xl text-white-light mb-4">
            {nombre ? `Gracias, ${nombre}.` : 'Gracias.'}
          </h2>

          <div className="w-16 h-px bg-gold/40 mx-auto mb-6" />

          <p className="font-inter text-sand text-lg leading-relaxed mb-4">
            Recibí tus respuestas. Antes de la clase voy a revisarlas con detenimiento
            para adaptar el contenido a lo que realmente necesita la comunidad.
          </p>

          <p className="font-inter text-sand/60 text-base leading-relaxed">
            Nos vemos pronto.
          </p>

          <p className="font-garamond italic text-gold text-xl mt-6">
            — Andrés Caro ❤️‍🔥
          </p>
        </motion.div>
      </div>
    </section>
  )
}
