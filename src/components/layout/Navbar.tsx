import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Moon, Sun, Monitor, Menu, X, Command, Globe } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useChat } from '../../contexts/ChatContext'
import { cn } from '../../utils'

const NAV_ITEMS = [
  { key: 'home', href: '#hero' },
  { key: 'about', href: '#about' },
  { key: 'skills', href: '#skills' },
  { key: 'experience', href: '#experience' },
  { key: 'education', href: '#education' },
  { key: 'projects', href: '#projects' },
  { key: 'github', href: '#github' },
  { key: 'blog', href: '#blog' },
  { key: 'contact', href: '#contact' },
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { theme, setTheme } = useTheme()
  const { toggleChat } = useChat()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.4 }
    )
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Keyboard shortcut for command palette / chat
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        toggleChat()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [toggleChat])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleLang = () => {
    const next = i18n.language === 'en' ? 'ta' : 'en'
    i18n.changeLanguage(next)
    localStorage.setItem('language', next)
  }

  const cycleTheme = () => {
    const order: Array<typeof theme> = ['dark', 'light', 'system']
    const next = order[(order.indexOf(theme) + 1) % order.length]
    setTheme(next)
  }

  const ThemeIcon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor

  return (
    <header
      role="banner"
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled ? 'glass shadow-lg' : 'bg-transparent'
      )}
      style={{ padding: isScrolled ? '0.75rem 1.5rem' : '1.25rem 1.5rem' }}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <a
          href="#hero"
          onClick={e => { e.preventDefault(); handleNavClick('#hero') }}
          className="relative group"
          aria-label="ZAKKI.DEV - Go to home"
        >
          <span className="font-space font-bold text-xl gradient-text">ZAKKI.DEV</span>
          <span
            className="absolute bottom-0 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
            style={{ background: 'linear-gradient(90deg, var(--electric-blue), var(--neon-cyan))' }}
          />
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1" role="list">
          {NAV_ITEMS.map(item => (
            <li key={item.key}>
              <a
                href={item.href}
                onClick={e => { e.preventDefault(); handleNavClick(item.href) }}
                className={cn(
                  'relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                  activeSection === item.href.slice(1)
                    ? 'text-primary'
                    : 'hover:text-primary'
                )}
                style={{
                  color: activeSection === item.href.slice(1) ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                }}
                aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
              >
                {t(`nav.${item.key}`)}
                {activeSection === item.href.slice(1) && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{ background: 'var(--neon-cyan)' }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-2">
          {/* Language */}
          <button
            onClick={toggleLang}
            className="p-2 rounded-lg transition-colors duration-200 hover:bg-white/5"
            style={{ color: 'var(--text-secondary)' }}
            aria-label={`Switch to ${i18n.language === 'en' ? 'Tamil' : 'English'}`}
            title={i18n.language === 'en' ? 'தமிழ்' : 'English'}
          >
            <Globe size={18} />
          </button>

          {/* Theme */}
          <button
            onClick={cycleTheme}
            className="p-2 rounded-lg transition-colors duration-200 hover:bg-white/5"
            style={{ color: 'var(--text-secondary)' }}
            aria-label={`Current theme: ${theme}. Click to cycle themes`}
          >
            <ThemeIcon size={18} />
          </button>

          {/* AI chat shortcut */}
          <button
            onClick={toggleChat}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            style={{
              background: 'rgba(37, 99, 235, 0.1)',
              border: '1px solid rgba(37, 99, 235, 0.3)',
              color: 'var(--electric-blue)',
            }}
            aria-label="Open AI Assistant (Ctrl+K)"
            title="Ctrl+K"
          >
            <Command size={14} />
            <span>Ask AI</span>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg"
          style={{ color: 'var(--text-primary)' }}
          onClick={() => setMobileOpen(p => !p)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden"
            style={{ borderTop: '1px solid rgba(37,99,235,0.15)' }}
          >
            <div className="py-4 max-w-7xl mx-auto flex flex-col gap-1">
              {NAV_ITEMS.map(item => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={e => { e.preventDefault(); handleNavClick(item.href) }}
                  className="px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200"
                  style={{
                    color: activeSection === item.href.slice(1) ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                    background: activeSection === item.href.slice(1) ? 'rgba(34,211,238,0.05)' : 'transparent',
                  }}
                >
                  {t(`nav.${item.key}`)}
                </a>
              ))}
              <div className="flex items-center gap-2 px-4 py-2 mt-2" style={{ borderTop: '1px solid rgba(37,99,235,0.1)' }}>
                <button
                  onClick={toggleLang}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm"
                  style={{ color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)' }}
                >
                  <Globe size={16} />
                  {i18n.language === 'en' ? 'தமிழ்' : 'English'}
                </button>
                <button
                  onClick={cycleTheme}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm"
                  style={{ color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.03)' }}
                >
                  <ThemeIcon size={16} />
                  {theme}
                </button>
                <button
                  onClick={() => { toggleChat(); setMobileOpen(false) }}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm"
                  style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--electric-blue)', border: '1px solid rgba(37,99,235,0.2)' }}
                >
                  <Command size={16} />
                  AI
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
