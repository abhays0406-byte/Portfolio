import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiStar, FiGitBranch, FiClock, FiRefreshCw, FiAlertCircle, FiUsers } from 'react-icons/fi'
import TiltCard from './TiltCard'
import { StaggerList, SectionHeading, fadeUp, scaleIn } from './SectionWrapper'
import { useGitHub, getLangColor } from '../hooks/useGitHub'

// Repos to always pin at the top (your key projects)
const PINNED = ['Cafeteria-Management-System', 'VisionGuard-AI']

// Skeleton card shown while loading
function SkeletonCard() {
  return (
    <div className="glass-card p-6 animate-pulse">
      <div className="h-3 w-16 bg-slate-700 rounded mb-4" />
      <div className="h-5 w-3/4 bg-slate-700 rounded mb-3" />
      <div className="space-y-2 mb-6">
        <div className="h-3 bg-slate-700/70 rounded w-full" />
        <div className="h-3 bg-slate-700/70 rounded w-5/6" />
        <div className="h-3 bg-slate-700/70 rounded w-4/6" />
      </div>
      <div className="flex gap-2 mb-6">
        <div className="h-6 w-16 bg-slate-700/60 rounded-full" />
        <div className="h-6 w-20 bg-slate-700/60 rounded-full" />
      </div>
      <div className="flex gap-4">
        <div className="h-4 w-24 bg-slate-700/50 rounded" />
        <div className="h-4 w-16 bg-slate-700/50 rounded" />
      </div>
    </div>
  )
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr)
  const days  = Math.floor(diff / 86400000)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30)  return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}

function RepoCard({ repo }) {
  const accent = getLangColor(repo.language)

  return (
    <TiltCard intensity={8} className="group h-full">
      <div
        className="glass-card overflow-hidden h-full hover:border-purple-500/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 ease-out"
        style={{ transform: 'translateZ(0)' }}
      >
        {/* Top accent bar */}
        <div style={{ background: `linear-gradient(90deg, ${accent}99, #06b6d455)`, height: '3px' }} />

        <div className="p-6 flex flex-col h-full">

          {/* Top row: collab badge */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {repo._isCollab && (
              <span className="text-xs font-mono px-2 py-1 rounded border border-cyan-500/40 text-cyan-400 bg-cyan-500/10 flex items-center gap-1">
                <FiUsers size={10} />
                Collab
              </span>
            )}
            {/* show owner if it's a collab from another account */}
            {repo._isCollab && (
              <span className="text-xs text-slate-600 font-mono ml-auto truncate">
                {repo.owner?.login}
              </span>
            )}
          </div>

          {/* Repo name */}
          <h3 className="text-lg font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300 leading-snug">
            {repo.name.replace(/-/g, ' ').replace(/_/g, ' ')}
          </h3>

          {/* Description */}
          <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
            {repo.description || 'No description provided.'}
          </p>

          {/* Topics */}
          {repo.topics?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {repo.topics.slice(0, 4).map(topic => (
                <span key={topic} className="text-xs px-2 py-0.5 rounded-full bg-purple-900/40 text-purple-300 border border-purple-500/20">
                  {topic}
                </span>
              ))}
            </div>
          )}

          {/* Stats row */}
          <div className="flex items-center gap-4 text-xs text-slate-500 mb-5">
            {repo.stargazers_count > 0 && (
              <span className="flex items-center gap-1">
                <FiStar size={12} className="text-yellow-400" />
                {repo.stargazers_count}
              </span>
            )}
            {repo.forks_count > 0 && (
              <span className="flex items-center gap-1">
                <FiGitBranch size={12} className="text-cyan-400" />
                {repo.forks_count}
              </span>
            )}
            <span className="flex items-center gap-1 ml-auto">
              <FiClock size={11} />
              {timeAgo(repo.updated_at)}
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 pt-3 border-t border-slate-700/40">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors duration-200"
            >
              <FiGithub size={15} />
              Source Code
            </a>
            {repo.homepage ? (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <FiExternalLink size={15} />
                Visit Website
              </a>
            ) : (
              <span className="flex items-center gap-2 text-sm text-slate-600 cursor-not-allowed select-none">
                <FiExternalLink size={15} />
                Visit Website
              </span>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  )
}

export default function Projects() {
  const { profile, repos, loading, error } = useGitHub()

  // Sort: pinned first, then rest
  const sorted = [
    ...repos.filter(r => PINNED.includes(r.name)),
    ...repos.filter(r => !PINNED.includes(r.name)),
  ]

  // Show max 6 repos
  const displayed = sorted.slice(0, 6)

  return (
    <section id="projects" className="relative section-padding">
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-purple-700/6 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="What I've Built" title="Projects" />

        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          className="flex justify-center mb-8"
        >
          <span className="flex items-center gap-2 text-xs font-mono text-slate-500 border border-slate-700/50 rounded-full px-4 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Live from GitHub · Auto-updates when you push
            <FiRefreshCw size={11} className="ml-1" />
          </span>
        </motion.div>

        {/* Error state */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex items-center justify-center gap-3 text-slate-400 text-sm mb-8 glass-card p-4 max-w-md mx-auto"
          >
            <FiAlertCircle className="text-red-400" size={16} />
            Couldn't reach GitHub API. Showing cached data if available.
          </motion.div>
        )}

        {/* Cards grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <StaggerList className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.1} delay={0.05}>
            {displayed.map(repo => (
              <motion.div key={repo.id} variants={fadeUp} className="h-full">
                <RepoCard repo={repo} />
              </motion.div>
            ))}
          </StaggerList>
        )}

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <a
            href={`https://github.com/${profile?.login ?? 'abhays0406-byte'}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glow-btn px-6 py-2.5 text-sm font-semibold text-white"
          >
            <FiGithub size={15} />
            View All Repositories
          </a>
        </motion.div>
      </div>
    </section>
  )
}
