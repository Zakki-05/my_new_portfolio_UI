import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { Clock, Tag } from 'lucide-react'

const DRAFT_POSTS = [
  { id: '1', title: 'Getting Started with FastAPI', category: 'Backend', readingTime: 8, tags: ['Python', 'FastAPI', 'API'], draft: true },
  { id: '2', title: 'Understanding REST APIs: A Practical Guide', category: 'Backend', readingTime: 10, tags: ['REST', 'API', 'HTTP'], draft: true },
  { id: '3', title: 'PostgreSQL with Python: SQLAlchemy Basics', category: 'Database', readingTime: 12, tags: ['PostgreSQL', 'Python', 'SQLAlchemy'], draft: true },
  { id: '4', title: 'My Backend Development Journey', category: 'Career', readingTime: 6, tags: ['Career', 'Learning', 'Backend'], draft: true },
]

export default function BlogSection() {
  const { t } = useTranslation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <span
              className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-4"
              style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', color: 'var(--electric-blue)' }}
            >
              08. {t('nav.blog')}
            </span>
            <h2 id="blog-heading" className="text-3xl sm:text-4xl font-space font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              Technical Writing
            </h2>
            <p className="text-sm max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Articles about backend development, Python, APIs, and software engineering.
            </p>
            <div
              className="inline-flex items-center gap-2 mt-4 px-3 py-1.5 rounded-full text-xs"
              style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#F59E0B' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" aria-hidden="true" />
              Articles coming soon — drafts in progress
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {DRAFT_POSTS.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08 }}
                className="p-5 rounded-2xl relative overflow-hidden"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid rgba(37,99,235,0.08)',
                }}
                aria-label={`Draft article: ${post.title}`}
              >
                {/* Draft watermark */}
                <div
                  className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded"
                  style={{ background: 'rgba(245,158,11,0.1)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.2)' }}
                >
                  Draft
                </div>

                <span
                  className="text-xs px-2 py-0.5 rounded mb-3 inline-block"
                  style={{ background: 'rgba(37,99,235,0.1)', color: 'var(--electric-blue)' }}
                >
                  {post.category}
                </span>
                <h3 className="font-space font-semibold text-base mb-3" style={{ color: 'var(--text-primary)' }}>
                  {post.title}
                </h3>
                <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readingTime} min read
                  </span>
                  <div className="flex items-center gap-1 flex-wrap">
                    <Tag size={12} />
                    {post.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-1.5 py-0.5 rounded" style={{ background: 'rgba(37,99,235,0.08)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
