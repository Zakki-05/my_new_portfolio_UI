import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { MapPin, Briefcase, GraduationCap, Code2, BookOpen, Zap } from 'lucide-react'
import { profile } from '../content/profile'
import { skillCategories } from '../content/profile/skills'

const INTERESTS = [
  'Backend Development',
  'REST API Design',
  'Database Architecture',
  'Community-Focused Software',
  'Open Source',
  'Continuous Learning',
]

const CURRENTLY_LEARNING = skillCategories.find(c => c.id === 'learning')?.skills || []

function InfoCard({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) {
  return (
    <div
      className="flex items-start gap-3 p-4 rounded-xl transition-all duration-200"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(37,99,235,0.1)' }}
    >
      <div
        className="p-2 rounded-lg flex-shrink-0"
        style={{ background: 'rgba(37,99,235,0.1)' }}
      >
        <Icon size={16} style={{ color: 'var(--electric-blue)' }} />
      </div>
      <div>
        <p className="text-xs mb-0.5" style={{ color: 'var(--text-secondary)' }}>{label}</p>
        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{value}</p>
      </div>
    </div>
  )
}

export default function AboutSection() {
  const { t } = useTranslation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [photoSrc, setPhotoSrc] = useState('/images/profile.png')
  const [photoFailed, setPhotoFailed] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-padding relative"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span
              className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-4"
              style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', color: 'var(--electric-blue)' }}
            >
              01. {t('about.title')}
            </span>
            <h2 id="about-heading" className="text-3xl sm:text-4xl lg:text-5xl font-space font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('about.subtitle')}
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left — Story */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Developer Profile Photo */}
              <div
                className="relative rounded-2xl overflow-hidden aspect-square max-w-sm mx-auto lg:mx-0 group"
                style={{
                  background: 'radial-gradient(circle at 50% 35%, rgba(37,99,235,0.22) 0%, rgba(139,92,246,0.12) 40%, var(--bg-surface) 80%)',
                  border: '1px solid rgba(37,99,235,0.25)',
                  boxShadow: '0 0 40px rgba(37,99,235,0.12)',
                }}
              >
                <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" aria-hidden="true" />
                {!photoFailed ? (
                  <img
                    src={photoSrc}
                    alt={`${profile.name} — Python Backend & Full Stack Developer`}
                    className="relative z-10 w-full h-full object-contain object-bottom pt-4 transition-transform duration-500 group-hover:scale-105"
                    onError={() => {
                      if (photoSrc === '/images/profile.png') {
                        setPhotoSrc('https://github.com/Zakki-05.png')
                      } else {
                        setPhotoFailed(true)
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-bg-primary to-bg-secondary">
                    <div
                      className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-space font-bold text-white mb-4"
                      style={{ background: 'linear-gradient(135deg, var(--electric-blue), var(--violet))' }}
                    >
                      Z
                    </div>
                    <p className="font-space font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                      {profile.name}
                    </p>
                    <p className="font-mono text-xs mt-1" style={{ color: 'var(--neon-cyan)' }}>
                      ZAKKI.DEV
                    </p>
                  </div>
                )}

                <div
                  className="absolute inset-0 z-10 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(5,5,8,0.85) 0%, transparent 40%)' }}
                  aria-hidden="true"
                />

                {/* Availability badge overlay */}
                <div
                  className="absolute bottom-4 left-4 z-30"
                  aria-live="polite"
                >
                  <div
                    className="availability-badge backdrop-blur-md shadow-lg"
                    style={{ background: 'rgba(5, 5, 8, 0.85)' }}
                  >
                    <span className="dot" aria-hidden="true" />
                    <span>Open to Opportunities</span>
                  </div>
                </div>
              </div>

              {/* Info cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <InfoCard icon={Briefcase} label={t('about.currentRole')} value={`${profile.currentRole} @ ${profile.currentCompany}`} />
                <InfoCard icon={GraduationCap} label={t('about.education')} value="Online MCA, SRMIST" />
                <InfoCard icon={MapPin} label="Location" value={profile.location} />
                <InfoCard icon={Code2} label="Focus" value="Backend Development" />
              </div>
            </motion.div>

            {/* Right — Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* About paragraphs */}
              <div className="space-y-4">
                {profile.about.map((para, i) => (
                  <p key={i} className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Interests */}
              <div>
                <h3 className="font-space font-semibold text-lg mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <Zap size={18} style={{ color: 'var(--electric-blue)' }} />
                  {t('about.interests')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map(interest => (
                    <span
                      key={interest}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium"
                      style={{
                        background: 'rgba(37,99,235,0.08)',
                        border: '1px solid rgba(37,99,235,0.15)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Currently learning */}
              <div>
                <h3 className="font-space font-semibold text-lg mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <BookOpen size={18} style={{ color: 'var(--neon-cyan)' }} />
                  {t('about.learning')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {CURRENTLY_LEARNING.map(skill => (
                    <span
                      key={skill.name}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5"
                      style={{
                        background: 'rgba(34,211,238,0.06)',
                        border: '1px solid rgba(34,211,238,0.2)',
                        color: 'var(--neon-cyan)',
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Career goals */}
              <div
                className="p-5 rounded-xl"
                style={{ background: 'rgba(37,99,235,0.05)', border: '1px solid rgba(37,99,235,0.15)' }}
              >
                <h3 className="font-space font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Career Goal</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Becoming a proficient backend engineer who builds scalable, maintainable systems while continuously exploring new technologies — from distributed APIs to full-stack applications — to solve real-world problems.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
