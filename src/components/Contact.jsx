import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiMail, FiGithub, FiLinkedin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { ScrollReveal, StaggerList, SectionHeading, fadeLeft, fadeRight, scaleIn } from './SectionWrapper'

// Keys are read from .env (VITE_ prefix exposes them to the client bundle).
// Copy .env.example → .env and fill in your values. Never commit .env.
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

// Client-side rate limit: max 3 submissions per 10-minute window.
const RATE_LIMIT_MAX    = 3
const RATE_LIMIT_WINDOW = 10 * 60 * 1000 // 10 minutes in ms

function checkRateLimit() {
  try {
    const raw       = sessionStorage.getItem('contact_submissions')
    const history   = raw ? JSON.parse(raw) : []
    const now       = Date.now()
    const recent    = history.filter(ts => now - ts < RATE_LIMIT_WINDOW)
    if (recent.length >= RATE_LIMIT_MAX) return false
    recent.push(now)
    sessionStorage.setItem('contact_submissions', JSON.stringify(recent))
    return true
  } catch {
    return true // fail open if sessionStorage unavailable
  }
}

// Strip control characters and trim to prevent log injection / oversized payloads.
function sanitize(str, maxLen = 500) {
  return String(str).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, maxLen)
}

const contactLinks = [
  { icon: <FiMail size={20} />,     label: 'Email',    value: 'abhays0406@gmail.com',  href: 'mailto:abhays0406@gmail.com',            color: '#ec4899' },
  { icon: <FiGithub size={20} />,   label: 'GitHub',   value: 'abhays0406-byte',        href: 'https://github.com/abhays0406-byte',     color: '#ffffff' },
  { icon: <FiLinkedin size={20} />, label: 'LinkedIn', value: 'abhays0406',             href: 'https://www.linkedin.com/in/abhays0406/', color: '#0A66C2' },
  { icon: <SiLeetcode size={20} />, label: 'LeetCode', value: 'abhaysingh0406',         href: 'https://leetcode.com/u/abhaysingh0406/',  color: '#FFA116' },
]

export default function Contact() {
  const [formData, setFormData]   = useState({ name: '', email: '', title: '', message: '' })
  const [status, setStatus]       = useState('idle')
  const [errors, setErrors]       = useState({})

  const validate = () => {
    const errs = {}
    if (!formData.name.trim())    errs.name    = 'Name is required'
    if (!formData.email.trim())   errs.email   = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Invalid email'
    if (!formData.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    // Client-side rate limiting — prevents form spam
    if (!checkRateLimit()) {
      setErrors({ form: 'Too many messages. Please wait a few minutes before trying again.' })
      return
    }

    setStatus('sending')
    try {
      // Send sanitized values explicitly rather than the raw form ref,
      // so control characters and oversized payloads never reach EmailJS.
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    sanitize(formData.name,    100),
          from_email:   sanitize(formData.email,   200),
          subject:      sanitize(formData.title,   200),
          message:      sanitize(formData.message, 2000),
        },
        EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      setFormData({ name: '', email: '', title: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      // Do NOT log the raw error object — it can contain internal EmailJS
      // details (request IDs, endpoint URLs) that shouldn't be in the console.
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  return (
    <section id="contact" className="relative section-padding pb-24">
      <div className="absolute left-0 bottom-0 w-80 h-80 rounded-full bg-cyan-600/6 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Let's Talk" title="Contact" />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-slate-400 text-center max-w-md mx-auto text-sm leading-relaxed mb-14 -mt-10"
        >
          Have a project in mind or want to connect? I&apos;m always open to interesting
          conversations and opportunities.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          <ScrollReveal variants={fadeLeft} delay={0.05}>
            <h3 className="text-xl font-bold text-white mb-2">Get In Touch</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Whether you have a question, a project idea, or just want to say hi —
              my inbox is always open. I&apos;ll get back to you as soon as possible.
            </p>

            <StaggerList className="flex flex-col gap-4" stagger={0.1} delay={0.05}>
              {contactLinks.map(({ icon, label, value, href, color }) => (
                <motion.a
                  key={label}
                  variants={scaleIn}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 glass-card p-4 hover:border-purple-500/50 transition-all duration-300 group"
                  whileHover={{ x: 4 }}
                >
                  <span
                    className="p-2 rounded-lg group-hover:scale-110 transition-transform duration-300"
                    style={{ color, background: `${color}18` }}
                  >
                    {icon}
                  </span>
                  <div>
                    <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">{label}</p>
                    <p className="text-sm text-slate-200 font-medium">{value}</p>
                  </div>
                </motion.a>
              ))}
            </StaggerList>
          </ScrollReveal>

          <ScrollReveal variants={fadeRight} delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 flex flex-col gap-5"
              noValidate
            >
              <div>
                <label htmlFor="name" className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5 block">
                  Your Name *
                </label>
                <input
                  id="name" type="text" name="name"
                  value={formData.name} onChange={handleChange}
                  placeholder="Abhay Singh"
                  className={`w-full bg-slate-800/50 border rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-200 ${errors.name ? 'border-red-500/60' : 'border-slate-700/60 focus:border-purple-500/60'}`}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5 block">
                  Email Address *
                </label>
                <input
                  id="email" type="email" name="email"
                  value={formData.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full bg-slate-800/50 border rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-200 ${errors.email ? 'border-red-500/60' : 'border-slate-700/60 focus:border-purple-500/60'}`}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="title" className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5 block">
                  Subject
                </label>
                <input
                  id="title" type="text" name="title"
                  value={formData.title} onChange={handleChange}
                  placeholder="Project Collaboration"
                  className="w-full bg-slate-800/50 border border-slate-700/60 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/60 transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5 block">
                  Message *
                </label>
                <textarea
                  id="message" name="message"
                  value={formData.message} onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  rows={5}
                  className={`w-full bg-slate-800/50 border rounded-lg px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all duration-200 resize-none ${errors.message ? 'border-red-500/60' : 'border-slate-700/60 focus:border-purple-500/60'}`}
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="glow-btn w-full py-3 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <><FiSend size={16} /> Send Message</>
                )}
              </motion.button>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 border border-green-400/20 rounded-lg p-3"
                >
                  <FiCheckCircle size={16} />
                  Message sent! I&apos;ll get back to you soon.
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg p-3"
                >
                  <FiAlertCircle size={16} />
                  Something went wrong. Please email me directly.
                </motion.div>
              )}

              {errors.form && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-yellow-400 text-sm bg-yellow-400/10 border border-yellow-400/20 rounded-lg p-3"
                >
                  <FiAlertCircle size={16} />
                  {errors.form}
                </motion.div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
