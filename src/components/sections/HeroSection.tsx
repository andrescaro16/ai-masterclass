'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useFormStore } from '@/store/formStore'
import { Button } from '@/components/ui/button'
import { ArrowRight, Clock, ListChecks, User } from 'lucide-react'

export function HeroSection() {
  const startForm = useFormStore((s) => s.startForm)
  const [imgError, setImgError] = useState(false)

  return (
    <section className="min-h-screen bg-obsidian flex items-center relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-horizon/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 py-20 w-full">
        <div className="flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-12 md:gap-16">

          {/* Left: content */}
          <div className="flex-1 max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/25 bg-gold/8 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse-slow" />
              <span className="font-mono text-amber text-xs tracking-widest uppercase">
                Diagnóstico previo · Clase de IA
              </span>
            </div>

            {/* Title */}
            <h1 className="font-garamond text-5xl md:text-6xl text-white-light leading-[1.1] mb-6 text-balance">
              Antes de la clase,{' '}
              <em className="text-gold not-italic">cuéntame sobre ti.</em>
            </h1>

            {/* Description */}
            <p className="font-inter text-sand text-lg leading-relaxed mb-8 max-w-lg">
              Este diagnóstico rápido me ayuda a adaptar la clase a las necesidades
              reales de tu empresa. Sin tecnicismos innecesarios, sin teoría vacía.
            </p>

            {/* Metadata */}
            <div className="flex items-center gap-6 mb-10">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber/70" />
                <span className="font-mono text-amber text-sm">~ 4 minutos</span>
              </div>
              <div className="flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-sand/50" />
                <span className="font-mono text-sand/70 text-sm">15 preguntas</span>
              </div>
            </div>

            {/* CTA */}
            <Button
              onClick={startForm}
              size="lg"
              className="group gap-3 shadow-2xl shadow-amber/25 hover:shadow-amber/40 hover:scale-[1.02] transition-all duration-200"
            >
              Comenzar diagnóstico
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Right: photo */}
          <div className="flex justify-center md:justify-end md:pt-4">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gold/20 blur-xl scale-110" />
              {/* Photo container */}
              <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden border-2 border-gold/40 ring-4 ring-gold/10 shadow-2xl bg-graphite flex items-center justify-center">
                {!imgError ? (
                  <Image
                    src="/andres-caro.jpg"
                    alt="Andrés Caro"
                    fill
                    className="object-cover"
                    priority
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <User className="w-20 h-20 text-sand/30" strokeWidth={1} />
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
