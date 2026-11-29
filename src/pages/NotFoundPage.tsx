import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'var(--bg-primary)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        {/* 404 */}
        <div
          className="text-8xl font-space font-bold gradient-text mb-4"
          aria-label="404"
        >
          404
        </div>
        
        {/* SVG decoration */}
        <svg viewBox="0 0 200 100" className="w-48 mx-auto mb-6 opacity-30" aria-hidden="true">
          <rect x="10" y="30" width="180" height="40" rx="4" fill="none" stroke="#2563EB" strokeWidth="1" />
          <text x="100" y="55" textAnchor="middle" fontFamily="'JetBrains Mono'" fontSize="12" fill="#22D3EE">
            page_not_found()
          </text>
        </svg>

        <h1 className="text-2xl font-space font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
          Page Not Found
        </h1>
        <p className="text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex gap-3 justify-center">
          <a
            href="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, var(--electric-blue), var(--violet))',
              color: 'white',
            }}
          >
            <Home size={16} />
            Go Home
          </a>
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-200 hover:scale-105"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(37,99,235,0.2)',
              color: 'var(--text-primary)',
            }}
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  )
}
