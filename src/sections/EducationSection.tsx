import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, MapPin, ExternalLink } from 'lucide-react'
import { OrganizationLogo, getOrgKey } from '../components/common/OrganizationLogo'
import { education } from '../content/profile/education'

export default function EducationSection() {
  const { t } = useTranslation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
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
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-8"
              >
                {/* Timeline line */}
                {i < education.length - 1 && (
                  <div
                    className="absolute left-3.5 top-12 bottom-0 w-0.5"
                    style={{ background: 'rgba(37,99,235,0.2)' }}
                    aria-hidden="true"
                  />
                )}

                {/* Dot */}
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

                {/* Card */}
                <div
                  className="rounded-2xl p-4 sm:p-6"
                  style={{
                    background: 'var(--bg-surface)',
                    border: `1px solid ${edu.current ? 'rgba(139,92,246,0.3)' : 'rgba(37,99,235,0.1)'}`,
                    boxShadow: edu.current ? '0 0 20px rgba(139,92,246,0.06)' : 'none',
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                      <OrganizationLogo org={getOrgKey(edu.institution)} name={edu.institution} size={48} />
                      <div className="min-w-0">
                        <div className="flex flex-wrap gap-2 mb-2">
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{
                              background: edu.current ? 'rgba(139,92,246,0.1)' : 'rgba(34,197,94,0.1)',
                              color: edu.current ? 'var(--violet)' : 'var(--success)',
                            }}
                          >
                            {edu.current ? t('education.pursuing') : t('education.completed')}
                          </span>
                        </div>
                        <h3 className="font-space font-bold text-lg sm:text-xl" style={{ color: 'var(--text-primary)' }}>
                          {edu.degree}
                        </h3>
                        <p className="text-sm mt-1" style={{ color: 'var(--electric-blue)' }}>
                          {edu.field}
                        </p>
                      </div>
                    </div>
                    <div className="sm:text-right flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1 flex-shrink-0">
                      <span className="font-mono text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {edu.startYear} – {edu.endYear || t('education.pursuing')}
                      </span>
                      {edu.current && (
                        <span className="text-xs" style={{ color: 'var(--violet)' }}>
                          {t('education.expected')} {edu.endYear}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <span className="flex items-center gap-1.5">
                      <GraduationCap size={14} />
                      {edu.institutionUrl ? (
                        <a
                          href={edu.institutionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline flex items-center gap-1"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {edu.institution}
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <span style={{ color: 'var(--text-primary)' }}>{edu.institution}</span>
                      )}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} />
                      {edu.location}
                    </span>
                  </div>

                  {edu.description && (
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {edu.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
