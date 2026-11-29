import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { achievements } from '../content/profile'

export default function AchievementsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-padding"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h2 id="achievements-heading" className="text-3xl sm:text-4xl font-space font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              Milestones & Achievements
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Verified accomplishments in my journey
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((ach, i) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-4 rounded-xl"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid rgba(37,99,235,0.1)',
                }}
              >
                <span className="text-3xl flex-shrink-0" role="img" aria-label={ach.title}>
                  {ach.icon}
                </span>
                <div>
                  <h3 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                    {ach.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {ach.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
