import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { useState, useEffect, useRef } from 'react'

const roles = [
  'Aspiring Software Developer',
  'Frontend Developer',
  'Problem Solver',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const mouseX  = useMotionValue(0)
  const mouseY  = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [12, -12])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12])

  const sectionRef = useRef(null)

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width  - 0.5)
    mouseY.set((e.clientY - rect.top)  / rect.height - 0.5)
  }
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0) }

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, roleIndex])

  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  }
  const itemVariants = {
    hidden:  { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center section-padding"
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] rounded-full bg-purple-700/8 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={itemVariants} className="text-cyan-400 font-mono text-sm md:text-base mb-4 tracking-widest uppercase">
            Hello, I&apos;m
          </motion.p>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            <span className="gradient-text">Abhay Singh</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="text-lg md:text-xl text-slate-300 font-mono mb-6 h-8">
            <span className="text-purple-400">&gt; </span>
            <span>{displayed}</span>
            <span className="animate-pulse text-cyan-400">|</span>
          </motion.div>

          <motion.p variants={itemVariants} className="text-slate-400 text-sm md:text-base max-w-lg mb-10 leading-relaxed">
            B.Tech CSE student at ITM Gwalior, building real-world solutions with
            code. Passionate about frontend development and AI-driven applications.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-10">
            <a href="#projects" className="glow-btn px-6 py-3 text-white font-semibold text-sm">
              View My Work
            </a>
            <a href="#contact" className="px-6 py-3 text-sm font-semibold text-purple-400 border border-purple-500/50 rounded-lg hover:bg-purple-500/10 transition-all duration-300">
              Get In Touch
            </a>
            <a
              href="/Abhay_Singh_Resume.pdf"
              download="Abhay_Singh_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-cyan-400 border border-cyan-500/50 rounded-lg hover:bg-cyan-500/10 transition-all duration-300 group"
            >
              <FiDownload size={15} className="group-hover:animate-bounce" />
              Resume
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center gap-5">
            {[
              { icon: <FiGithub size={20} />,   href: 'https://github.com/abhays0406-byte',      label: 'GitHub' },
              { icon: <FiLinkedin size={20} />, href: 'https://www.linkedin.com/in/abhays0406/', label: 'LinkedIn' },
              { icon: <SiLeetcode size={20} />, href: 'https://leetcode.com/u/abhaysingh0406/',  label: 'LeetCode' },
              { icon: <FiMail size={20} />,     href: 'mailto:abhays0406@gmail.com',             label: 'Email' },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-full border border-purple-500/30 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/60 hover:bg-cyan-400/5 transition-all duration-300"
              >
                {icon}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <div className="w-8 h-12 border-2 border-slate-400/50 rounded-full flex justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
          />
        </div>
        <span className="text-[10px] tracking-widest uppercase font-mono text-slate-500">Scroll Down</span>
      </motion.div>
    </section>
  )
}
