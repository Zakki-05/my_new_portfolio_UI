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
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg"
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
