import React from 'react'
import { motion } from 'framer-motion'

interface BlurTextProps {
  text: string
  delay?: number
  className?: string
  animateBy?: 'words' | 'letters'
  direction?: 'top' | 'bottom'
}

export const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  className = '',
  animateBy = 'words',
  direction = 'top',
}) => {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('')

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {elements.map((el, i) => (
        <motion.span
          key={i}
          initial={{
            filter: 'blur(10px)',
            opacity: 0,
            y: direction === 'top' ? -20 : 20,
          }}
          whileInView={{
            filter: 'blur(0px)',
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.55,
            delay: (i * delay) / 1000,
            ease: 'easeOut',
          }}
          className={`inline-block ${animateBy === 'words' ? 'mr-[0.3em]' : ''}`}
        >
          {el}
        </motion.span>
      ))}
    </span>
  )
}
