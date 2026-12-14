import { useState, useEffect } from 'react'

const GITHUB_USERNAME = 'abhays0406-byte'
const CACHE_KEY       = 'github_data_cache_v2'
const CACHE_TTL       = 1000 * 60 * 10 // 10 minutes

const KNOWN_COLLAB_REPOS = [
  'aniketshri1312-debug/VisionGuard-AI',
]

// Optional: set VITE_GITHUB_TOKEN in .env to raise the rate limit from
// 60 req/hr (unauthenticated) to 5000 req/hr (authenticated).
// A fine-grained token with zero scopes (public read-only) is enough.
const GITHUB_HEADERS = import.meta.env.VITE_GITHUB_TOKEN
  ? { Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}` }
  : {}

async function fetchCollabRepo(ownerRepo) {
  try {
    const res = await fetch(`https://api.github.com/repos/${ownerRepo}`, {
      headers: GITHUB_HEADERS,
    })
    if (!res.ok) return null
    const data = await res.json()
    return { ...data, _isCollab: true }
  } catch {
    return null
  }
}

export function useGitHub() {
  const [profile, setProfile] = useState(null)
  const [repos,   setRepos]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY)
        if (cached) {
          const { data, timestamp } = JSON.parse(cached)
          if (Date.now() - timestamp < CACHE_TTL) {
            setProfile(data.profile)
            setRepos(data.repos)
            setLoading(false)
            return
          }
        }
      } catch (_) { /* ignore cache errors */ }

      try {
        const [profileRes, ownReposRes, ...collabResults] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers: GITHUB_HEADERS }),
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, { headers: GITHUB_HEADERS }),
          ...KNOWN_COLLAB_REPOS.map(fetchCollabRepo),
        ])

        if (!profileRes.ok || !ownReposRes.ok) throw new Error('GitHub API unavailable')

        const profileData  = await profileRes.json()
        const ownReposData = await ownReposRes.json()

        const ownRepos = ownReposData
          .filter(r => !r.fork)
          .map(r => ({ ...r, _isCollab: false }))

        const collabRepos = collabResults.filter(Boolean)

        const seen   = new Set()
        const merged = [...ownRepos, ...collabRepos]
          .filter(r => { if (seen.has(r.id)) return false; seen.add(r.id); return true })
          .sort((a, b) => {
            if (b.stargazers_count !== a.stargazers_count)
              return b.stargazers_count - a.stargazers_count
            return new Date(b.updated_at) - new Date(a.updated_at)
          })

        setProfile(profileData)
        setRepos(merged)

        sessionStorage.setItem(CACHE_KEY, JSON.stringify({
          data: { profile: profileData, repos: merged },
          timestamp: Date.now(),
        }))
      } catch (err) {
        // Surface a generic message to the UI; do not expose internal error details.
        setError('Unable to load repositories')
      } finally {
        setLoading(false)
      }
    }

    fetchAll()
  }, [])

  return { profile, repos, loading, error }
}

export const LANG_COLORS = {
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Python:     '#3776AB',
  HTML:       '#E34F26',
  CSS:        '#1572B6',
  'C++':      '#00599C',
  C:          '#00599C',
  Java:       '#ED8B00',
  Rust:       '#CE422B',
  Go:         '#00ADD8',
  Shell:      '#89E051',
  Vue:        '#42B883',
  SCSS:       '#C6538C',
  Jupyter:    '#DA5B0B',
  Makefile:   '#427819',
}

export function getLangColor(lang) {
  return LANG_COLORS[lang] ?? '#7c3aed'
}
