import React, { useEffect, Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowDown, Sparkles, MessageCircle } from 'lucide-react'
import { Github, Linkedin } from '../components/common/BrandIcons'
import { profile } from '../content/profile'
import { useChat } from '../contexts/ChatContext'
import { supportsWebGL, prefersReducedMotion } from '../utils'

// Lazy load 3D scene only if WebGL is supported
const ThreeScene = lazy(() => import('../components/three/HeroScene'))

const TYPED_TITLES = [
  'Python Backend Developer',
  'FastAPI Developer',
  'Full Stack Developer',
  'REST API Engineer',
  'Web Developer',
]

function TypedTitle() {
  const [idx, setIdx] = React.useState(0)
  const [displayed, setDisplayed] = React.useState('')
  const [isDeleting, setIsDeleting] = React.useState(false)
  const reduced = prefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      setDisplayed(TYPED_TITLES[0])
      return
    }
    const current = TYPED_TITLES[idx]
    const delay = isDeleting ? 50 : 100

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(current.slice(0, displayed.length + 1))
        if (displayed.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setDisplayed(current.slice(0, displayed.length - 1))
        if (displayed.length === 0) {
          setIsDeleting(false)
          setIdx(p => (p + 1) % TYPED_TITLES.length)
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [displayed, isDeleting, idx, reduced])

  return (
    <span className="font-mono" style={{ color: 'var(--neon-cyan)' }}>
      {displayed}
      <span className="animate-blink">|</span>
    </span>
  )
}

export default function HeroSection() {
  const { t } = useTranslation()
  const { openChat } = useChat()
  const hasWebGL = supportsWebGL()
  const hasReducedMotion = prefersReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section
      id="hero"
      aria-label="Hero — Introduction"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* 3D Scene — lazy loaded, interactive centerpiece */}
      {hasWebGL && !hasReducedMotion && (
        <div className="absolute inset-0 z-0 opacity-35 lg:opacity-100" aria-hidden="true">
          <Suspense fallback={null}>
            <ThreeScene />
          </Suspense>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 pointer-events-none">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl pointer-events-auto"
        >
          {/* Availability badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="availability-badge" role="status" aria-live="polite">
              <span className="dot" aria-hidden="true" />
              <span>{t('hero.badge')}</span>
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={itemVariants}
            className="text-lg font-medium mb-2"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t('hero.greeting')}
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-space text-4xl sm:text-5xl lg:text-7xl font-bold mb-4 leading-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Mohammad{' '}
            <span className="gradient-text">Zakki</span>{' '}
            Adnaan P
          </motion.h1>

          {/* Typed title */}
          <motion.div
            variants={itemVariants}
            className="text-lg sm:text-2xl lg:text-3xl font-medium mb-6 min-h-[2.5rem]"
          >
            <TypedTitle />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg max-w-2xl mb-10 leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {profile.tagline}
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap gap-3">
            <a
              href="#projects"
              onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="magnetic-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              style={{
                background: 'linear-gradient(135deg, var(--electric-blue), var(--violet))',
                boxShadow: '0 0 20px rgba(37,99,235,0.3)',
              }}
            >
              <Sparkles size={18} />
              {t('hero.cta.explore')}
            </a>

            <a
              href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="magnetic-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(37,99,235,0.3)',
                color: 'var(--text-primary)',
              }}
            >
              {t('hero.cta.connect')}
            </a>

            <button
              onClick={openChat}
              className="magnetic-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              style={{
                background: 'rgba(34,211,238,0.08)',
                border: '1px solid rgba(34,211,238,0.25)',
                color: 'var(--neon-cyan)',
              }}
              aria-label="Open AI Assistant"
            >
              <MessageCircle size={18} />
              {t('hero.cta.ai')}
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 mt-8">
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Find me on</span>
            <div className="flex gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}
                aria-label="GitHub profile"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.2)', color: '#0077B5' }}
                aria-label="LinkedIn profile"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="mt-8 pb-6 sm:mt-0 sm:pb-0 sm:absolute sm:bottom-8 sm:left-1/2 sm:-translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        aria-hidden="true"
      >
        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={16} style={{ color: 'var(--neon-cyan)' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}
