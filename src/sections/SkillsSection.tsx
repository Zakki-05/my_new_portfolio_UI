import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { Search } from 'lucide-react'
import { skillCategories } from '../content/profile/skills'
import type { Skill } from '../types'

function SkillLevelBadge({ level }: { level: Skill['level'] }) {
  const { t } = useTranslation()
  const styles: Record<Skill['level'], { bg: string; color: string; label: string }> = {
    proficient: {
      bg: 'rgba(34,197,94,0.1)',
      color: '#22C55E',
      label: t('skills.levelProficient'),
    },
    familiar: {
      bg: 'rgba(37,99,235,0.1)',
      color: 'var(--electric-blue)',
      label: t('skills.levelFamiliar'),
    },
    learning: {
      bg: 'rgba(34,211,238,0.1)',
      color: 'var(--neon-cyan)',
      label: t('skills.levelLearning'),
    },
  }
  const s = styles[level]
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full font-medium"
      style={{ background: s.bg, color: s.color }}
      aria-label={`Level: ${s.label}`}
    >
      {s.label}
    </span>
  )
}

function SkillCard({ skill, delay = 0 }: { skill: Skill; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      className="group flex items-center justify-between p-3 rounded-xl transition-all duration-200 hover:scale-105"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid ${skill.level === 'learning' ? 'rgba(34,211,238,0.15)' : 'rgba(37,99,235,0.12)'}`,
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: skill.color || 'var(--electric-blue)' }}
          aria-hidden="true"
        />
        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
          {skill.name}
        </span>
      </div>
      <SkillLevelBadge level={skill.level} />
    </motion.div>
  )
}

export default function SkillsSection() {
  const { t } = useTranslation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filteredCategories = useMemo(() => {
    return skillCategories
      .filter(cat => activeCategory === 'all' || cat.id === activeCategory)
      .map(cat => ({
        ...cat,
        skills: cat.skills.filter(skill =>
          skill.name.toLowerCase().includes(search.toLowerCase())
        ),
      }))
      .filter(cat => cat.skills.length > 0)
  }, [activeCategory, search])

  const totalSkills = skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0)

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-4"
              style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)', color: 'var(--violet)' }}
            >
              02. {t('skills.title')}
            </span>
            <h2 id="skills-heading" className="text-3xl sm:text-4xl lg:text-5xl font-space font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('skills.subtitle')}
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {totalSkills} technologies across {skillCategories.length} categories
            </p>
          </div>

          {/* Search */}
          <div className="relative max-w-sm mx-auto mb-8">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-secondary)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder={t('skills.searchPlaceholder')}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid rgba(37,99,235,0.2)',
                color: 'var(--text-primary)',
              }}
              aria-label="Search skills"
            />
          </div>

          {/* Category filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Skill categories">
            <button
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                background: activeCategory === 'all' ? 'var(--electric-blue)' : 'rgba(255,255,255,0.03)',
                color: activeCategory === 'all' ? 'white' : 'var(--text-secondary)',
                border: activeCategory === 'all' ? 'none' : '1px solid rgba(37,99,235,0.1)',
              }}
            >
              {t('skills.allCategories')}
            </button>
            {skillCategories.map(cat => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: activeCategory === cat.id ? 'var(--electric-blue)' : 'rgba(255,255,255,0.03)',
                  color: activeCategory === cat.id ? 'white' : 'var(--text-secondary)',
                  border: activeCategory === cat.id ? 'none' : '1px solid rgba(37,99,235,0.1)',
                }}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-4 mb-8 text-xs">
            {(['proficient', 'familiar', 'learning'] as const).map(level => {
              const styles = {
                proficient: { color: '#22C55E', label: 'Proficient' },
                familiar: { color: 'var(--electric-blue)', label: 'Familiar' },
                learning: { color: 'var(--neon-cyan)', label: 'Currently Learning' },
              }
              return (
                <div key={level} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: styles[level].color }} aria-hidden="true" />
                  <span style={{ color: 'var(--text-secondary)' }}>{styles[level].label}</span>
                </div>
              )
            })}
          </div>

          {/* Skill categories grid */}
          <AnimatePresence mode="popLayout">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCategories.map((cat, ci) => (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3, delay: ci * 0.05 }}
                  className="rounded-2xl p-5"
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid rgba(37,99,235,0.1)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl" aria-hidden="true">{cat.icon}</span>
                    <h3 className="font-space font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {cat.name}
                    </h3>
                    <span
                      className="ml-auto text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--electric-blue)' }}
                    >
                      {cat.skills.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {cat.skills.map((skill, si) => (
                      <SkillCard key={skill.name} skill={skill} delay={si * 0.05} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>

          {filteredCategories.length === 0 && (
            <div className="text-center py-12" style={{ color: 'var(--text-secondary)' }}>
              <p>No skills found for "{search}"</p>
              <button onClick={() => setSearch('')} className="mt-2 text-sm underline" style={{ color: 'var(--electric-blue)' }}>
                Clear search
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
