import React from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useTheme } from '../../contexts/ThemeContext'
import { useLenis } from '../../hooks/useLenis'
import Navbar from '../layout/Navbar'
import CustomCursor from '../common/CustomCursor'
import ChatBot from '../chatbot/ChatBot'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const { resolvedTheme } = useTheme()
  useLenis()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div className={resolvedTheme === 'dark' ? 'dark' : 'light'} style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', minHeight: '100vh' }}>
      {/* Skip to content — visible only on keyboard Tab focus */}
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-4 focus-visible:z-[100] focus-visible:px-4 focus-visible:py-2 focus-visible:rounded-lg focus-visible:text-sm focus-visible:font-semibold focus-visible:shadow-xl"
        style={{ background: 'var(--electric-blue)', color: 'white' }}
      >
        Skip to main content
      </a>

      {/* Scroll progress */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
      />

      {/* Custom cursor — desktop only */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main id="main-content" role="main">
        {children}
      </main>

      {/* AI Chat */}
      <ChatBot />
    </div>
  )
}
