import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { Star, GitFork, ExternalLink, Users, BookOpen } from 'lucide-react'
import { Github } from '../components/common/BrandIcons'
import { profile } from '../content/profile'
import { config } from '../config'
import type { GitHubStats } from '../types'

const STATIC_GITHUB_FALLBACK: GitHubStats = {
  username: 'Zakki-05',
  name: 'Mohammad Zakki Adnaan P',
  bio: 'Python Backend Developer | Full Stack Developer | Building practical solutions with code.',
  avatarUrl: '',
  publicRepos: 10,
  followers: 0,
  following: 0,
  totalStars: 0,
  profileUrl: 'https://github.com/Zakki-05',
  repositories: [
    { id: 1, name: 'Nexora_Technologies_UI', description: 'Employee Management System Frontend (React + TypeScript)', url: 'https://github.com/Zakki-05/Nexora_Technologies_UI', stars: 0, forks: 0, language: 'TypeScript', topics: ['react', 'typescript', 'employee-management'], updatedAt: '2026-11', isPrivate: false },
    { id: 2, name: 'Nexora_Technologies_Server', description: 'Employee Management System Backend (FastAPI + PostgreSQL)', url: 'https://github.com/Zakki-05/Nexora_Technologies_Server', stars: 0, forks: 0, language: 'Python', topics: ['fastapi', 'postgresql', 'python'], updatedAt: '2026-11', isPrivate: false },
    { id: 3, name: 'local-problems-reporter', description: 'Pernambut Hub - Community Problem Reporting Platform', url: 'https://github.com/Zakki-05/local-problems-reporter', stars: 0, forks: 0, language: 'Python', topics: ['community', 'web-app'], updatedAt: '2026-10', isPrivate: false },
    { id: 4, name: 'JobFlow-Frontend', description: 'Job Application Tracking Platform Frontend', url: 'https://github.com/Zakki-05/JobFlow-Frontend', stars: 0, forks: 0, language: 'JavaScript', topics: ['react', 'job-tracker'], updatedAt: '2026-09', isPrivate: false },
    { id: 5, name: 'pernambut-connect-ui', description: 'Pernambut Connect Community Platform Frontend', url: 'https://github.com/Zakki-05/pernambut-connect-ui', stars: 0, forks: 0, language: 'TypeScript', topics: ['react', 'community'], updatedAt: '2026-08', isPrivate: false },
    { id: 6, name: 'shoes', description: 'Shoes website - Frontend practice project', url: 'https://github.com/Zakki-05/shoes', stars: 0, forks: 0, language: 'HTML', topics: ['frontend', 'html', 'css'], updatedAt: '2026-07', isPrivate: false },
  ],
}

const LANG_COLORS: Record<string, string> = {
  Python: '#3776AB',
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  HTML: '#E34F26',
  CSS: '#1572B6',
  default: '#8B5CF6',
}

export default function GitHubSection() {
  const { t } = useTranslation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchGitHub = async () => {
      // Try backend cache first
      if (config.apiBaseUrl) {
        try {
          const res = await fetch(`${config.apiBaseUrl}/api/v1/github/stats`, { signal: AbortSignal.timeout(5000) })
          if (res.ok) {
            const data = await res.json()
            setStats(data)
            setLoading(false)
            return
          }
        } catch {}
      }
      // Try GitHub public API directly (rate-limited, unauthenticated)
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${config.githubUsername}`, { signal: AbortSignal.timeout(5000) }),
          fetch(`https://api.github.com/users/${config.githubUsername}/repos?sort=updated&per_page=6`, { signal: AbortSignal.timeout(5000) }),
        ])
        if (userRes.ok && reposRes.ok) {
          const user = await userRes.json()
          const repos = await reposRes.json()
          const totalStars = Array.isArray(repos) ? repos.reduce((acc: number, r: { stargazers_count: number }) => acc + r.stargazers_count, 0) : 0
          setStats({
            username: user.login,
            name: user.name || user.login,
            bio: user.bio || '',
            avatarUrl: user.avatar_url,
            publicRepos: user.public_repos,
            followers: user.followers,
            following: user.following,
            totalStars,
            profileUrl: user.html_url,
            repositories: Array.isArray(repos) ? repos.slice(0, 6).map((r: { id: number; name: string; description: string; html_url: string; stargazers_count: number; forks_count: number; language: string; topics: string[]; updated_at: string; private: boolean }) => ({
              id: r.id,
              name: r.name,
              description: r.description,
              url: r.html_url,
              stars: r.stargazers_count,
              forks: r.forks_count,
              language: r.language,
              topics: r.topics || [],
              updatedAt: r.updated_at,
              isPrivate: r.private,
            })) : [],
          })
          setLoading(false)
          return
        }
      } catch {}
      // Fall back to static data
      setStats(STATIC_GITHUB_FALLBACK)
      setError(true)
      setLoading(false)
    }
    fetchGitHub()
  }, [])

  const statCards = stats ? [
    { label: t('github.repos'), value: stats.publicRepos, icon: BookOpen },
    { label: t('github.followers'), value: stats.followers, icon: Users },
    { label: t('github.following'), value: stats.following, icon: Users },
    { label: t('github.stars'), value: stats.totalStars, icon: Star },
  ] : []

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="section-padding"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-4"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-secondary)' }}
            >
              06. {t('github.title')}
            </span>
            <h2 id="github-heading" className="text-3xl sm:text-4xl lg:text-5xl font-space font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('github.subtitle')}
            </h2>
          </div>

          {loading && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton h-24 rounded-2xl" />
              ))}
            </div>
          )}

          {!loading && stats && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {statCards.map(card => (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-5 rounded-2xl"
                    style={{ background: 'var(--bg-surface)', border: '1px solid rgba(37,99,235,0.1)' }}
                  >
                    <card.icon size={20} className="mx-auto mb-2" style={{ color: 'var(--electric-blue)' }} aria-hidden="true" />
                    <p className="text-2xl font-space font-bold gradient-text">{card.value}</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{card.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Repositories */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {stats.repositories.map((repo, i) => (
                  <motion.a
                    key={repo.id}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="block p-4 rounded-xl transition-all duration-200 hover:scale-105 group"
                    style={{
                      background: 'var(--bg-surface)',
                      border: '1px solid rgba(37,99,235,0.1)',
                      textDecoration: 'none',
                    }}
                    aria-label={`Repository: ${repo.name}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Github size={14} style={{ color: 'var(--text-secondary)' }} aria-hidden="true" />
                        <span className="text-sm font-semibold truncate" style={{ color: 'var(--electric-blue)' }}>
                          {repo.name}
                        </span>
                      </div>
                      <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2" style={{ color: 'var(--text-secondary)' }} aria-hidden="true" />
                    </div>
                    <p className="text-xs mb-3 line-clamp-2" style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                      {repo.description || 'No description'}
                    </p>
                    <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ background: LANG_COLORS[repo.language] || LANG_COLORS.default }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star size={11} aria-label="Stars" />
                        {repo.stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork size={11} aria-label="Forks" />
                        {repo.forks}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* CTA */}
              <div className="text-center mt-8">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-105"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Github size={18} />
                  View all repositories on GitHub
                  <ExternalLink size={14} />
                </a>
              </div>

              {error && (
                <p className="text-center text-xs mt-4" style={{ color: 'var(--text-secondary)' }}>
                  Showing cached data. Live GitHub stats may differ.
                </p>
              )}
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}
