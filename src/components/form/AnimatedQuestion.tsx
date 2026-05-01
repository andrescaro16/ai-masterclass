'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.4, 0, 0.2, 1] as [number, number, number, number]

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.38,
      ease: EASE,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    transition: {
      duration: 0.25,
      ease: EASE,
    },
  }),
}

interface Props {
  children: ReactNode
  step: number
  direction: number
}

export function AnimatedQuestion({ children, step, direction }: Props) {
  return (
    <motion.div
      key={step}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}
