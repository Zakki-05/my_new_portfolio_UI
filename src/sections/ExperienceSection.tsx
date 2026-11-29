import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { Briefcase, ChevronDown, ChevronUp, MapPin, Calendar } from 'lucide-react'
import { OrganizationLogo, getOrgKey } from '../components/common/OrganizationLogo'
import { experiences } from '../content/profile/experience'

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(index === 0)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  const isInternship = exp.type === 'internship'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      {/* Timeline line */}
      {index < experiences.length - 1 && (
        <div
          className="absolute left-3.5 top-10 bottom-0 w-0.5"
          style={{ background: 'rgba(37,99,235,0.2)' }}
          aria-hidden="true"
        />
      )}

      {/* Timeline dot */}
      <div
        className="absolute left-0 top-5 w-7 h-7 rounded-full flex items-center justify-center"
        style={{
          background: exp.current ? 'var(--electric-blue)' : 'var(--bg-surface)',
          border: `2px solid ${exp.current ? 'var(--neon-cyan)' : 'rgba(37,99,235,0.3)'}`,
          boxShadow: exp.current ? '0 0 12px rgba(34,211,238,0.3)' : 'none',
        }}
        aria-hidden="true"
      >
        <Briefcase size={12} style={{ color: exp.current ? 'white' : 'var(--electric-blue)' }} />
      </div>

      {/* Card */}
      <div
        className="rounded-2xl overflow-hidden transition-all duration-300"
        style={{
          background: 'var(--bg-surface)',
          border: `1px solid ${exp.current ? 'rgba(37,99,235,0.3)' : 'rgba(37,99,235,0.1)'}`,
          boxShadow: exp.current ? '0 0 20px rgba(37,99,235,0.08)' : 'none',
        }}
      >
        <button
          onClick={() => setExpanded(p => !p)}
          className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 sm:gap-4"
          aria-expanded={expanded}
          aria-controls={`exp-${exp.id}`}
        >
          <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
            <OrganizationLogo org={getOrgKey(exp.company)} name={exp.company} size={44} />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{
                    background: isInternship ? 'rgba(139,92,246,0.1)' : 'rgba(34,197,94,0.1)',
                    color: isInternship ? 'var(--violet)' : 'var(--success)',
                  }}
                >
                  {t(`experience.${exp.type}`)}
                </span>
                {exp.current && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1"
                    style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--neon-cyan)' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" aria-hidden="true" />
                    {t('experience.present')}
                  </span>
                )}
              </div>
              <h3 className="font-space font-bold text-base sm:text-lg" style={{ color: 'var(--text-primary)' }}>
                {exp.title}
              </h3>
              <p className="font-medium text-sm mt-0.5" style={{ color: 'var(--electric-blue)' }}>
                {exp.company}
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {exp.id === 'colan-intern'
                    ? '4-Month Internship'
                    : isInternship
                    ? 'Internship'
                    : `Oct 2026 – ${t('experience.present')}`}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {exp.location}
                </span>
              </div>
            </div>
          </div>
          <div style={{ color: 'var(--text-secondary)', flexShrink: 0 }}>
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </div>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              id={`exp-${exp.id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 space-y-5" style={{ borderTop: '1px solid rgba(37,99,235,0.1)' }}>
                <p className="text-sm leading-relaxed mt-5" style={{ color: 'var(--text-secondary)' }}>
                  {exp.description}
                </p>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {t('experience.responsibilities')}
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-1.5">
                    {exp.responsibilities.map(r => (
                      <li key={r} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <span style={{ color: 'var(--neon-cyan)', marginTop: '4px', flexShrink: 0 }}>▸</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {t('experience.technologies')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map(tech => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-lg font-mono"
                        style={{
                          background: 'rgba(37,99,235,0.08)',
                          border: '1px solid rgba(37,99,235,0.15)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function ExperienceSection() {
  const { t } = useTranslation()

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-padding"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-4"
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', color: 'var(--success)' }}
          >
            03. {t('experience.title')}
          </span>
          <h2 id="experience-heading" className="text-3xl sm:text-4xl lg:text-5xl font-space font-bold" style={{ color: 'var(--text-primary)' }}>
            {t('experience.subtitle')}
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
