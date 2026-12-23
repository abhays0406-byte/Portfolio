import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-purple-900/30 bg-[#0a0a1a]/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-lg font-bold gradient-text font-mono">&lt;Abhay /&gt;</span>

        <p className="text-slate-500 text-xs flex items-center gap-1">
          © {year} Abhay Singh. Built with{' '}
          <FiHeart className="text-pink-500 inline" size={12} />{' '}
          using React + Tailwind CSS
        </p>

        <div className="flex items-center gap-4">
          {[
            { icon: <FiGithub size={18} />,   href: 'https://github.com/abhays0406-byte',      label: 'GitHub' },
            { icon: <FiLinkedin size={18} />, href: 'https://www.linkedin.com/in/abhays0406/', label: 'LinkedIn' },
            { icon: <SiLeetcode size={18} />, href: 'https://leetcode.com/u/abhaysingh0406/',  label: 'LeetCode' },
            { icon: <FiMail size={18} />,     href: 'mailto:abhays0406@gmail.com',             label: 'Email' },
          ].map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-slate-500 hover:text-purple-400 transition-colors duration-200"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
