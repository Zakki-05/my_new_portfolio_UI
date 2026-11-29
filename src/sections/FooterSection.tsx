import { Mail, Heart, ArrowUp } from 'lucide-react'
import { Github, Linkedin } from '../components/common/BrandIcons'
import { profile } from '../content/profile'

export default function FooterSection() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      role="contentinfo"
      className="relative py-12 px-4"
      style={{ background: 'var(--bg-secondary)', borderTop: '1px solid rgba(37,99,235,0.1)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="text-xl font-space font-bold gradient-text mb-2">ZAKKI.DEV</div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Python Backend Developer & Full Stack Developer building practical solutions from Pernambut, Tamil Nadu, India.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-sm mb-3" style={{ color: 'var(--text-primary)' }}>Quick Links</h3>
            <div className="grid grid-cols-2 gap-1">
              {['About', 'Skills', 'Experience', 'Projects', 'GitHub', 'Contact'].map(link => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={e => { e.preventDefault(); document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' }) }}
                  className="text-sm py-1 transition-colors hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm mb-3" style={{ color: 'var(--text-primary)' }}>Connect</h3>
            <div className="space-y-2">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Mail size={14} />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Github size={14} />
                github.com/Zakki-05
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                <Linkedin size={14} />
                linkedin.com/in/mohammed-zakki-adnan-p
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: '1px solid rgba(37,99,235,0.08)' }}
        >
          <p className="text-xs flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
            Built with <Heart size={12} style={{ color: '#EF4444' }} aria-label="love" /> by Mohammad Zakki Adnaan P
            <span style={{ color: 'rgba(37,99,235,0.4)' }}>•</span>
            React • TypeScript • Three.js • FastAPI
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            © {new Date().getFullYear()} ZAKKI.DEV — All rights reserved
          </p>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg transition-all duration-200 hover:scale-110"
            style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', color: 'var(--electric-blue)' }}
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  )
}
