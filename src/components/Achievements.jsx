import { motion } from 'framer-motion'
import { FiBookOpen, FiActivity } from 'react-icons/fi'
import { HiOutlineTrophy } from 'react-icons/hi2'
import { ScrollReveal, StaggerList, SectionHeading, fadeLeft, fadeRight } from './SectionWrapper'

const achievementSections = [
  {
    icon:        <HiOutlineTrophy size={22} />,
    color:       '#F59E0B',
    borderColor: '#F59E0B44',
    bgColor:     '#F59E0B11',
    label:       'Hackathons',
    items: [
      {
        title:    '2nd Position — AI Synergy Hackathon 2.0',
        subtitle: 'IIITM Gwalior',
        desc:     'Secured 2nd place in AI Synergy Hackathon 2.0 at IIITM Gwalior, building innovative AI-driven solutions under tight competitive deadlines.',
      },
      {
        title:    '1st Runner-Up — SIH Internal Hackathon',
        subtitle: 'ITM Gwalior',
        desc:     'Achieved 1st runner-up position in the Smart India Hackathon (SIH) internal round at ITM Gwalior, demonstrating strong problem-solving and rapid prototyping skills.',
      },
      {
        title:    '1st Runner-Up — College Hackathon',
        subtitle: 'ITM Gwalior',
        desc:     'Achieved 1st runner-up position in the in-house hackathon at ITM Gwalior, demonstrating strong problem-solving and rapid prototyping skills.',
      },
    ],
  },
  {
    icon:        <FiBookOpen size={22} />,
    color:       '#7c3aed',
    borderColor: '#7c3aed44',
    bgColor:     '#7c3aed11',
    label:       'Certifications',
    items: [
      {
        title:    'MERN Stack Certification',
        subtitle: 'Unstop',
        desc:     'Comprehensive certification covering MongoDB, Express.js, React, and Node.js full-stack development.',
      },
      {
        title:    'MERN Stack Certification',
        subtitle: 'EduSkill',
        desc:     'Advanced MERN stack training covering modern full-stack development practices and deployment.',
      },
      {
        title:    'Frontend Developer + C Programming + HTML/CSS/JS + Computational Problem Solving',
        subtitle: 'Infosys Springboard',
        desc:     'Multi-course certification bundle covering frontend fundamentals, C programming, web technologies, and algorithmic problem solving.',
      },
      {
        title:    'Ethical Considerations for Generative AI',
        subtitle: 'IBM SkillsBuild',
        desc:     'Explored ethical frameworks for responsible AI development and deployment in real-world scenarios.',
      },
      {
        title:    'Introduction to Retrieval Augmented Generation (RAG)',
        subtitle: 'IBM SkillsBuild',
        desc:     'Learned the fundamentals of RAG architecture and how it enhances Large Language Models with external knowledge.',
      },
    ],
  },
  {
    icon:        <FiActivity size={22} />,
    color:       '#06b6d4',
    borderColor: '#06b6d444',
    bgColor:     '#06b6d411',
    label:       'Sports & Activities',
    items: [
      {
        title:    '3 KM Run — Ram Marathon',
        subtitle: 'Marathon Event',
        desc:     'Participated in a 3 KM community run, demonstrating dedication to physical fitness and community engagement.',
      },
      {
        title:    '5 KM Run — Amity Bhaag India',
        subtitle: 'Amity University Event',
        desc:     'Completed a 5 KM run at the Amity Bhaag India event, representing discipline, endurance, and an active lifestyle.',
      },
      {
        title:    '5 KM Run — Sekho IAF Marathon',
        subtitle: 'Gwalior',
        desc:     'Participated in the Sekho IAF Marathon 5 KM event in Gwalior, showcasing commitment to fitness and community spirit.',
      },
    ],
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="relative section-padding">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-600/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="My Journey" title="Achievements" />

        <div className="flex flex-col gap-14">
          {achievementSections.map(({ icon, color, borderColor, bgColor, label, items }) => (
            <div key={label}>
              <ScrollReveal variants={fadeLeft} delay={0.05}>
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="p-2 rounded-lg"
                    style={{ color, background: bgColor, border: `1px solid ${borderColor}` }}
                  >
                    {icon}
                  </span>
                  <h3 className="text-lg font-semibold text-white">{label}</h3>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: false, margin: '-60px' }}
                    transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex-1 h-px origin-left"
                    style={{ background: `linear-gradient(90deg, ${color}55, transparent)` }}
                  />
                </div>
              </ScrollReveal>

              <StaggerList className="grid md:grid-cols-2 gap-4" stagger={0.12} delay={0.1}>
                {items.map((item, iIdx) => (
                  <motion.div
                    key={item.title}
                    variants={iIdx % 2 === 0 ? fadeLeft : fadeRight}
                    className="glass-card p-5 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <div className="flex items-start gap-3">
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                        transition={{ repeat: Infinity, duration: 2.5, delay: iIdx * 0.4 }}
                        className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                      />
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1 group-hover:text-purple-300 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs font-mono mb-2" style={{ color }}>
                          {item.subtitle}
                        </p>
                        <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </StaggerList>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
