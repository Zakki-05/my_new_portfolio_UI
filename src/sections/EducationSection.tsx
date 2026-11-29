import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, MapPin, Calendar, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import { OrganizationLogo, getOrgKey } from '../components/common/OrganizationLogo'
import { education } from '../content/profile/education'

function EducationCard({ edu, index }: { edu: typeof education[0]; index: number }) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(index === 0)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      {/* Timeline line */}
      {index < education.length - 1 && (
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
          background: edu.current ? 'var(--violet)' : 'var(--bg-surface)',
          border: `2px solid ${edu.current ? 'var(--violet)' : 'rgba(37,99,235,0.3)'}`,
          boxShadow: edu.current ? '0 0 12px rgba(139,92,246,0.3)' : 'none',
        }}
        aria-hidden="true"
      >
        <GraduationCap size={12} style={{ color: edu.current ? 'white' : 'var(--electric-blue)' }} />
      </div>

      {/* Expandable Card */}
      <div
        className="rounded-2xl overflow-hidden transition-all duration-300"
        style={{
          background: 'var(--bg-surface)',
          border: `1px solid ${edu.current ? 'rgba(139,92,246,0.3)' : 'rgba(37,99,235,0.1)'}`,
          boxShadow: edu.current ? '0 0 20px rgba(139,92,246,0.06)' : 'none',
        }}
      >
        <button
          onClick={() => setExpanded(p => !p)}
          className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 sm:gap-4"
          aria-expanded={expanded}
          aria-controls={`edu-${edu.id}`}
        >
          <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
            <OrganizationLogo org={getOrgKey(edu.institution)} name={edu.institution} size={44} />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{
                    background: edu.current ? 'rgba(139,92,246,0.1)' : 'rgba(34,197,94,0.1)',
                    color: edu.current ? 'var(--violet)' : 'var(--success)',
                  }}
                >
                  {edu.current ? t('education.pursuing') : t('education.completed')}
                </span>
                {edu.current && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--neon-cyan)' }}
                  >
                    {t('education.expected')} {edu.endYear}
                  </span>
                )}
              </div>
              <h3 className="font-space font-bold text-base sm:text-lg" style={{ color: 'var(--text-primary)' }}>
                {edu.degree}
              </h3>
              <p className="font-medium text-sm mt-0.5" style={{ color: 'var(--electric-blue)' }}>
                {edu.institution}
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {edu.startYear} – {edu.endYear || t('education.pursuing')}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {edu.location}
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
              id={`edu-${edu.id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 space-y-5" style={{ borderTop: '1px solid rgba(37,99,235,0.1)' }}>
                {edu.description && (
                  <p className="text-sm leading-relaxed mt-5" style={{ color: 'var(--text-secondary)' }}>
                    {edu.description}
                  </p>
                )}

                {edu.highlights && edu.highlights.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
                      Focus Areas
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-1.5">
                      {edu.highlights.map(item => (
                        <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                          <span style={{ color: 'var(--neon-cyan)', marginTop: '4px', flexShrink: 0 }}>▸</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {edu.subjects && edu.subjects.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
                      Core Subjects &amp; Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.subjects.map(subj => (
                        <span
                          key={subj}
                          className="text-xs px-2.5 py-1 rounded-lg font-mono"
                          style={{
                            background: 'rgba(37,99,235,0.08)',
                            border: '1px solid rgba(37,99,235,0.15)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {edu.institutionUrl && (
                  <div>
                    <a
                      href={edu.institutionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
                      style={{ color: 'var(--neon-cyan)' }}
                    >
                      Visit Institution Website
                      <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function EducationSection() {
  const { t } = useTranslation()

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-4"
            style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', color: 'var(--electric-blue)' }}
          >
            04. {t('education.title')}
          </span>
          <h2 id="education-heading" className="text-3xl sm:text-4xl lg:text-5xl font-space font-bold" style={{ color: 'var(--text-primary)' }}>
            {t('education.subtitle')}
          </h2>
        </div>

        <div className="space-y-6">
          {education.map((edu, i) => (
            <EducationCard key={edu.id} edu={edu} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
