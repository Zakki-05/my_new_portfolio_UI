import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Search } from 'lucide-react'
import { Github } from '../components/common/BrandIcons'
import { projects } from '../content/projects'
import type { Project } from '../types'

const CATEGORIES = ['All', 'Employee Management System', 'Community Platform', 'Productivity Application', 'Personal Finance', 'E-Commerce', 'Frontend Development', 'Educational Website', 'Interactive Web App']

function StatusBadge({ status }: { status: Project['status'] }) {
  const { t } = useTranslation()
  const styles = {
    live: { bg: 'rgba(34,197,94,0.1)', color: '#22C55E', dot: '#22C55E' },
    development: { bg: 'rgba(245,158,11,0.1)', color: '#F59E0B', dot: '#F59E0B' },
    archived: { bg: 'rgba(100,116,139,0.1)', color: '#64748B', dot: '#64748B' },
  }
  const s = styles[status]
  return (
    <span
      className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium"
      style={{ background: s.bg, color: s.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} aria-hidden="true" />
      {t(`projects.status.${status}`)}
    </span>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useTranslation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: 'var(--bg-surface)',
        border: `1px solid ${project.flagship ? 'rgba(34,211,238,0.3)' : hovered ? 'rgba(37,99,235,0.3)' : 'rgba(37,99,235,0.1)'}`,
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? '0 20px 40px rgba(37,99,235,0.1)' : project.flagship ? '0 0 30px rgba(34,211,238,0.06)' : 'none',
      }}
      aria-label={`Project: ${project.title}`}
    >
      {/* Flagship badge */}
      {project.flagship && (
        <div
          className="absolute top-0 left-0 right-0 py-1.5 text-center text-xs font-semibold"
          style={{ background: 'linear-gradient(90deg, rgba(37,99,235,0.3), rgba(34,211,238,0.3))', color: 'var(--neon-cyan)' }}
        >
          ⭐ {t('projects.flagship')}
        </div>
      )}

      {/* Project thumbnail */}
      <div
        className="relative h-44 sm:h-48 overflow-hidden bg-bg-secondary"
        style={{ marginTop: project.flagship ? '30px' : '0' }}
      >
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-sm font-mono"
            style={{ color: 'var(--text-secondary)' }}
          >
            {project.title}
          </div>
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(17,24,39,0.75) 0%, transparent 50%)' }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-space font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {project.subtitle}
              </p>
            )}
          </div>
          <StatusBadge status={project.status} />
        </div>

        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
          {project.description.slice(0, 140)}...
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 5).map(tech => (
            <span
              key={tech}
              className="text-xs px-2 py-0.5 rounded font-mono"
              style={{
                background: 'rgba(37,99,235,0.08)',
                border: '1px solid rgba(37,99,235,0.1)',
                color: 'var(--text-secondary)',
              }}
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="text-xs px-2 py-0.5 rounded" style={{ color: 'var(--text-secondary)' }}>
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Action links */}
        <div className="flex flex-wrap gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
              style={{
                background: 'rgba(37,99,235,0.1)',
                border: '1px solid rgba(37,99,235,0.2)',
                color: 'var(--electric-blue)',
              }}
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink size={12} />
              {t('projects.viewLive')}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--text-secondary)',
              }}
              aria-label={`View ${project.title} source code on GitHub`}
            >
              <Github size={12} />
              {t('projects.viewCode')}
            </a>
          )}
          {project.frontendRepo && (
            <a
              href={project.frontendRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--text-secondary)',
              }}
              aria-label={`View ${project.title} frontend repository`}
            >
              <Github size={12} />
              {t('projects.viewFrontend')}
            </a>
          )}
          {project.backendRepo && (
            <a
              href={project.backendRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--text-secondary)',
              }}
              aria-label={`View ${project.title} backend repository`}
            >
              <Github size={12} />
              {t('projects.viewBackend')}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function ProjectsSection() {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filteredProjects = useMemo(() => {
    return projects
      .filter(p => activeCategory === 'All' || p.category === activeCategory)
      .filter(p =>
        search === '' ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.technologies.some(t => t.toLowerCase().includes(search.toLowerCase()))
      )
      .sort((a, b) => a.order - b.order)
  }, [activeCategory, search])

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-padding"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span
            className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-4"
            style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', color: 'var(--electric-blue)' }}
          >
            05. {t('projects.title')}
          </span>
          <h2 id="projects-heading" className="text-3xl sm:text-4xl lg:text-5xl font-space font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            {t('projects.subtitle')}
          </h2>
        </div>

        {/* Search */}
        <div className="relative max-w-sm mx-auto mb-8">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} aria-hidden="true" />
          <input
            type="search"
            placeholder={t('projects.searchPlaceholder')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
            style={{ background: 'var(--bg-surface)', border: '1px solid rgba(37,99,235,0.2)', color: 'var(--text-primary)' }}
            aria-label="Search projects"
          />
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0"
              style={{
                background: activeCategory === cat ? 'var(--electric-blue)' : 'rgba(255,255,255,0.03)',
                color: activeCategory === cat ? 'white' : 'var(--text-secondary)',
                border: activeCategory === cat ? 'none' : '1px solid rgba(37,99,235,0.1)',
              }}
              aria-pressed={activeCategory === cat}
            >
              {cat === 'All' ? t('projects.allProjects') : cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p style={{ color: 'var(--text-secondary)' }}>No projects found. <button onClick={() => { setSearch(''); setActiveCategory('All') }} className="underline" style={{ color: 'var(--electric-blue)' }}>Clear filters</button></p>
          </div>
        )}
      </div>
    </section>
  )
}
