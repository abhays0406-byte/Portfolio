import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export const fadeDown = {
  hidden: { opacity: 0, y: -40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export const fadeLeft = {
  hidden: { opacity: 0, x: -70 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export const fadeRight = {
  hidden: { opacity: 0, x: 70 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.82 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export const staggerContainer = (stagger = 0.12, delayChildren = 0.1) => ({
  hidden: {},
  show:   { transition: { staggerChildren: stagger, delayChildren } },
})

export function ScrollReveal({ children, variants = fadeUp, className = '', delay = 0, margin = '-80px' }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: false, margin })

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerList({ children, className = '', stagger = 0.12, delay = 0.05, margin = '-80px' }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: false, margin })

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, title, margin = '-80px' }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: false, margin })

  return (
    <div ref={ref} className="text-center mb-16 overflow-hidden">
      <motion.p
        variants={fadeDown}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3"
      >
        {eyebrow}
      </motion.p>

      <motion.h2
        variants={fadeUp}
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl font-bold gradient-text inline-block relative"
      >
        {title}
        <motion.span
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 to-cyan-400 origin-left block"
        />
      </motion.h2>
    </div>
  )
}
