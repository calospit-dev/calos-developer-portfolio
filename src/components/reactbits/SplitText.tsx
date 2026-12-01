import React from 'react'
import { motion } from 'framer-motion'

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  animationFrom?: { opacity: number; y: number }
  animationTo?: { opacity: number; y: number }
  easing?: [number, number, number, number] | string
  threshold?: number
  rootMargin?: string
  textAlign?: 'left' | 'right' | 'center' | 'justify' | 'initial' | 'inherit'
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 30,
  animationFrom = { opacity: 0, y: 30 },
  animationTo = { opacity: 1, y: 0 },
  textAlign = 'left',
}) => {
  const words = text.split(' ')

  return (
    <span
      className={`inline-block ${className}`}
      style={{ textAlign, whiteSpace: 'normal', wordBreak: 'break-word' }}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.28em]">
          {word.split('').map((char, charIndex) => {
            const overallIndex = words.slice(0, wordIndex).reduce((acc, w) => acc + w.length, 0) + charIndex
            return (
              <motion.span
                key={charIndex}
                initial={animationFrom}
                whileInView={animationTo}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (overallIndex * delay) / 1000,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            )
          })}
        </span>
      ))}
    </span>
  )
}
