import { motion } from 'framer-motion'
import { FiCode, FiCpu, FiZap } from 'react-icons/fi'
import { ScrollReveal, StaggerList, SectionHeading, fadeLeft, fadeRight, fadeUp, scaleIn } from './SectionWrapper'
import { useGitHub } from '../hooks/useGitHub'

const highlights = [
  {
    icon:  <FiCode size={24} />,
    title: 'Frontend Focus',
    desc:  'Crafting responsive, accessible web interfaces with HTML, CSS, and JavaScript.',
  },
  {
    icon:  <FiCpu size={24} />,
    title: 'Problem Solver',
    desc:  'Strong foundation in C/C++ and algorithmic thinking through competitive programming.',
  },
  {
    icon:  <FiZap size={24} />,
    title: 'Fast Learner',
    desc:  'Actively expanding into full-stack development and AI-powered applications.',
  },
]

export default function About() {
  const { profile } = useGitHub()

  return (
    <section id="about" className="relative section-padding">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-cyan-600/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Get To Know Me" title="About Me" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal variants={fadeLeft} className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 blur-xl opacity-30 animate-pulse" />
              <div className="relative w-64 h-64 rounded-full bg-gradient-to-br from-purple-900/60 to-cyan-900/40 border-2 border-purple-500/40 flex items-center justify-center overflow-hidden">
                {/* <img src="/profile.jpg" alt="Abhay Singh" className="w-full h-full object-cover" /> */}
                <div className="flex flex-col items-center gap-2 text-slate-400">
                  <span className="text-6xl font-bold gradient-text">AS</span>
                  <span className="text-xs font-mono text-slate-500">Add your photo</span>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-4 -right-4 bg-purple-600/80 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-white border border-purple-400/30"
              >
                Frontend Dev
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5 }}
                className="absolute -bottom-4 -left-4 bg-cyan-600/80 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-white border border-cyan-400/30"
              >
                Problem Solver
              </motion.div>
            </div>
          </ScrollReveal>

          <ScrollReveal variants={fadeRight} delay={0.1}>
            <h3 className="text-2xl font-bold text-white mb-4">
              Hi, I&apos;m <span className="gradient-text">Abhay Singh</span> 👋
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              I&apos;m currently pursuing my{' '}
              <span className="text-cyan-400 font-medium">B.Tech in Computer Science Engineering</span> at
              ITM Gwalior, in my second year. I have a strong interest in technology and software
              development, and I&apos;m continuously working on strengthening my technical foundation.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              From building a <span className="text-purple-400 font-medium">Cafeteria Management System</span> with
              vanilla JavaScript to co-developing{' '}
              <span className="text-purple-400 font-medium">VisionGuard AI</span> — an AI-powered tool to detect
              diabetic retinopathy using a smartphone — I love solving real problems with code.
            </p>

            <StaggerList className="grid grid-cols-2 gap-3" stagger={0.08} delay={0.05}>
              {[
                { label: 'Name',   value: 'Abhay Singh' },
                { label: 'Email',  value: 'abhays0406@gmail.com' },
                { label: 'Degree', value: 'B.Tech CSE' },
                { label: 'Status', value: 'Open to Work' },
              ].map(({ label, value }) => (
                <motion.div key={label} variants={fadeUp} className="flex flex-col">
                  <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">{label}</span>
                  <span className="text-sm text-slate-200 font-medium mt-0.5">{value}</span>
                </motion.div>
              ))}
            </StaggerList>

            {profile?.bio && (
              <motion.p
                variants={fadeUp}
                className="mt-4 text-slate-500 text-xs italic font-mono border-l-2 border-purple-500/40 pl-3"
              >
                &ldquo;{profile.bio}&rdquo; — GitHub bio
              </motion.p>
            )}
          </ScrollReveal>
        </div>

        <StaggerList className="grid md:grid-cols-3 gap-6 mt-16" stagger={0.15} delay={0.05}>
          {highlights.map(({ icon, title, desc }) => (
            <motion.div
              key={title}
              variants={scaleIn}
              className="glass-card p-6 hover:border-purple-500/50 transition-all duration-300 group"
            >
              <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                {icon}
              </div>
              <h4 className="text-white font-semibold mb-2">{title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </StaggerList>
      </div>
    </section>
  )
}
