import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  SiC, SiCplusplus, SiHtml5, SiCss, SiJavascript,
  SiPython, SiReact, SiTailwindcss, SiGit, SiGithub,
  SiOpencv, SiNodedotjs,
} from 'react-icons/si'
import { FiMonitor } from 'react-icons/fi'
import TiltCard from './TiltCard'
import { ScrollReveal, StaggerList, SectionHeading, fadeUp, scaleIn } from './SectionWrapper'

const skillCategories = [
  {
    category: 'Languages',
    skills: [
      { name: 'C',          icon: <SiC />,          color: '#00599C', level: 85 },
      { name: 'C++',        icon: <SiCplusplus />,   color: '#00599C', level: 82 },
      { name: 'Python',     icon: <SiPython />,      color: '#3776AB', level: 70 },
      { name: 'JavaScript', icon: <SiJavascript />,  color: '#F7DF1E', level: 75 },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML5',             icon: <SiHtml5 />,       color: '#E34F26', level: 90 },
      { name: 'CSS3',              icon: <SiCss />,         color: '#1572B6', level: 88 },
      { name: 'React',             icon: <SiReact />,       color: '#61DAFB', level: 65 },
      { name: 'Tailwind CSS',      icon: <SiTailwindcss />, color: '#06B6D4', level: 72 },
      { name: 'Responsive Design', icon: <FiMonitor />,     color: '#7c3aed', level: 85 },
    ],
  },
  {
    category: 'Tools & Libraries',
    skills: [
      { name: 'Git',     icon: <SiGit />,       color: '#F05032', level: 78 },
      { name: 'GitHub',  icon: <SiGithub />,    color: '#ffffff', level: 80 },
      { name: 'OpenCV',  icon: <SiOpencv />,    color: '#5C3EE8', level: 60 },
      { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933', level: 55 },
    ],
  },
]

function SkillBar({ name, icon, color, level, delay }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-xl" style={{ color }}>{icon}</span>
        <span className="text-sm font-medium text-slate-300">{name}</span>
        <span className="ml-auto text-xs text-slate-500 font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay: delay + 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, #7c3aed, ${color === '#ffffff' ? '#06b6d4' : color})`,
          }}
        />
      </div>
    </motion.div>
  )
}

const certBadges = [
  'MERN Stack (Unstop)',
  'MERN Stack (EduSkill)',
  'Frontend Developer (Infosys)',
  'C Programming (Infosys)',
  'HTML CSS JS (Infosys)',
  'Computational Problem Solving (Infosys)',
  'Generative AI Ethics (IBM)',
  'RAG Intro (IBM)',
]

export default function Skills() {
  return (
    <section id="skills" className="relative section-padding">
      <div className="absolute left-0 top-1/3 w-72 h-72 rounded-full bg-purple-700/8 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="What I Know" title="Skills" />

        <StaggerList className="grid md:grid-cols-3 gap-8" stagger={0.15} delay={0.05}>
          {skillCategories.map(({ category, skills }, catIdx) => (
            <motion.div key={category} variants={scaleIn}>
              <TiltCard intensity={6} className="h-full">
                <div className="glass-card p-6 h-full">
                  <h3 className="text-base font-semibold text-purple-400 font-mono mb-6 uppercase tracking-wider border-b border-purple-500/20 pb-3">
                    {category}
                  </h3>
                  <div className="flex flex-col gap-5">
                    {skills.map((skill, skillIdx) => (
                      <SkillBar
                        key={skill.name}
                        {...skill}
                        delay={catIdx * 0.08 + skillIdx * 0.07}
                      />
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </StaggerList>

        <ScrollReveal variants={fadeUp} delay={0.1} className="mt-12">
          <p className="text-center text-slate-500 text-sm font-mono mb-6 uppercase tracking-widest">
            Certified In
          </p>
          <StaggerList className="flex flex-wrap justify-center gap-3" stagger={0.06} delay={0}>
            {certBadges.map((cert) => (
              <motion.span
                key={cert}
                variants={scaleIn}
                className="px-4 py-2 text-xs font-mono text-slate-300 border border-purple-500/30 rounded-full hover:border-cyan-400/50 hover:text-cyan-300 transition-all duration-300 bg-purple-900/10 cursor-default"
              >
                {cert}
              </motion.span>
            ))}
          </StaggerList>
        </ScrollReveal>
      </div>
    </section>
  )
}
