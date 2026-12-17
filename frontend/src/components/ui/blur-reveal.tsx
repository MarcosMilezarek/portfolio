// Adaptado de https://spell.sh/r/blur-reveal.json; anima por palavra, sem desfoque, para não pesar na rolagem
"use client"
import { motion } from "motion/react"
import React from "react"
import { usePodeAnimar } from "@/lib/movimento"

export interface BlurRevealProps {
  children: string
  className?: string
  delay?: number
  onAnimationComplete?: () => void
  onAnimationStart?: () => void
  as?: keyof React.JSX.IntrinsicElements
  style?: React.CSSProperties
  inView?: boolean
  once?: boolean
}

const containerVariants = (delay: number) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: delay,
    },
  },
})

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
}

export function BlurReveal({
  children,
  className,
  delay = 0,
  onAnimationComplete,
  onAnimationStart,
  as = "p",
  style,
  inView = false,
  once = true,
}: BlurRevealProps) {
  const podeAnimar = usePodeAnimar()

  // Servidor, sem JS ou movimento reduzido: texto final, sem estado oculto
  if (!podeAnimar) {
    const Tag = as as React.ElementType
    return (
      <Tag className={className} style={style}>
        {children}
      </Tag>
    )
  }

  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div

  return (
    <MotionTag
      initial="hidden"
      whileInView={inView ? "visible" : undefined}
      animate={inView ? undefined : "visible"}
      variants={containerVariants(delay)}
      viewport={{ once }}
      className={className}
      onAnimationComplete={onAnimationComplete}
      onAnimationStart={onAnimationStart}
      style={style}
    >
      <span className="sr-only">{children}</span>
      {children &&
        children.split(" ").map((word, wordIndex) => (
          <React.Fragment key={`word-${wordIndex}`}>
            {wordIndex > 0 && " "}
            <motion.span variants={itemVariants} className="inline-block" aria-hidden="true">
              {word}
            </motion.span>
          </React.Fragment>
        ))}
    </MotionTag>
  )
}
