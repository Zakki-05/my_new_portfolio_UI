import React, { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { profile } from '../content/profile'
import { skillCategories } from '../content/profile/skills'
import { experiences } from '../content/profile/experience'
import { education } from '../content/profile/education'
import { projects } from '../content/projects'

type TerminalEntry = { type: 'input' | 'output' | 'error'; content: string; id: string }

function getCommandOutput(cmd: string): string {
  const command = cmd.trim().toLowerCase()
  const args = command.split(/\s+/)
  const baseCmd = args[0]

  switch (baseCmd) {
    case 'help':
      return `Available commands:
  about       - About Zakki
  skills      - List technical skills  
  experience  - Work experience
  education   - Educational background
  projects    - View projects
  github      - GitHub profile
  linkedin    - LinkedIn profile
  contact     - Contact information
  whoami      - Who is Zakki?
  neofetch    - System info
  theme       - Theme info
  language    - Current language
  clear       - Clear terminal
  
Type any command to get started!`

    case 'whoami':
      return `${profile.fullName}
${profile.title}
Location: ${profile.location}
Email: ${profile.email}
GitHub: ${profile.github}
LinkedIn: ${profile.linkedin}`

    case 'about':
      return profile.about.join('\n\n')

    case 'skills':
      return skillCategories
        .filter(c => c.id !== 'learning')
        .map(cat => `[${cat.name}]\n${cat.skills.map(s => `  • ${s.name} (${s.level})`).join('\n')}`)
        .join('\n\n')

    case 'experience':
      return experiences
        .map(exp => `${exp.title} @ ${exp.company}\n${exp.type === 'internship' ? '4-Month Internship' : 'Oct 2026 – Present'}\n${exp.location}`)
        .join('\n\n')

    case 'education':
      return education
        .map(e => `${e.degree}\n${e.institution} (${e.startYear}–${e.endYear || 'Present'})\nStatus: ${e.status}`)
        .join('\n\n')

    case 'projects':
      return projects.map((p, i) => `${i + 1}. ${p.title}${p.flagship ? ' ⭐' : ''}\n   ${p.subtitle || p.category}\n   ${p.liveUrl ? `Live: ${p.liveUrl}` : ''}${p.githubUrl ? `\n   GitHub: ${p.githubUrl}` : ''}`).join('\n\n')

    case 'github':
      return `GitHub: ${profile.github}\nUsername: Zakki-05\nOpen the link above to see public repositories.`

    case 'linkedin':
      return `LinkedIn: ${profile.linkedin}`

    case 'contact':
      return `Email: ${profile.email}\nGitHub: ${profile.github}\nLinkedIn: ${profile.linkedin}`

    case 'resume':
      return `Resume is not currently available for download.\nContact Zakki directly: ${profile.email}`

    case 'neofetch':
      return `          .---.          zakki@dev
         /     \\         ---------
        |       |        OS: ZAKKI.DEV Portfolio OS
        |  Z•A  |        Shell: Interactive Terminal
         \\  K  /         Languages: Python, JavaScript
          |K•I|          Backend: FastAPI, Django
          |   |          Frontend: React, Tailwind
          '---'          Database: PostgreSQL, MySQL
                         Uptime: Always Learning
                         Status: Open to Opportunities ✓`

    case 'theme':
      return `Current theme: dark\nSupported themes: dark, light, system\nUse the theme toggle in the navigation bar.`

    case 'language':
      return `Current language: English (en)\nAvailable: English (en), Tamil (ta)\nUse the language switcher in the navigation bar.`

    case 'clear':
      return '__CLEAR__'

    case '':
      return ''

    default:
      return `Command not found: ${baseCmd}\nType 'help' for available commands.`
  }
}

export default function TerminalSection() {
  const { t } = useTranslation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [entries, setEntries] = useState<TerminalEntry[]>([
    { type: 'output', content: `Welcome to the ZAKKI.DEV interactive terminal!\nType 'help' to see available commands.`, id: 'welcome' },
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim()
    if (!trimmed) return

    const output = getCommandOutput(trimmed)

    if (output === '__CLEAR__') {
      setEntries([])
      return
    }

    setEntries(prev => [
      ...prev,
      { type: 'input', content: `visitor@zakki.dev:~$ ${trimmed}`, id: `i-${Date.now()}` },
      { type: output.startsWith('Command not found') ? 'error' : 'output', content: output, id: `o-${Date.now()}` },
    ])
    setHistory(prev => [trimmed, ...prev.slice(0, 49)])
    setHistoryIdx(-1)
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50)
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const newIdx = Math.min(historyIdx + 1, history.length - 1)
      setHistoryIdx(newIdx)
      setInput(history[newIdx] || '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const newIdx = Math.max(historyIdx - 1, -1)
      setHistoryIdx(newIdx)
      setInput(newIdx === -1 ? '' : history[newIdx])
    } else if (e.key === 'Tab') {
      e.preventDefault()
      // Autocomplete
      const cmds = ['help', 'about', 'skills', 'experience', 'education', 'projects', 'github', 'linkedin', 'contact', 'clear', 'whoami', 'neofetch', 'theme', 'language', 'resume']
      const match = cmds.find(c => c.startsWith(input.toLowerCase()))
      if (match) setInput(match)
    }
  }

  const QUICK_COMMANDS = ['help', 'whoami', 'skills', 'projects', 'neofetch']

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <h2 id="terminal-heading" className="text-2xl sm:text-3xl font-space font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              {t('terminal.title')}
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              {t('terminal.subtitle')}
            </p>
          </div>

          {/* Quick command pills */}
          <div className="flex flex-wrap gap-2 mb-4 justify-center">
            {QUICK_COMMANDS.map(cmd => (
              <button
                key={cmd}
                onClick={() => executeCommand(cmd)}
                className="text-xs px-3 py-1.5 rounded-lg font-mono transition-all duration-200 hover:scale-105"
                style={{
                  background: 'rgba(37,99,235,0.08)',
                  border: '1px solid rgba(37,99,235,0.15)',
                  color: 'var(--electric-blue)',
                }}
                aria-label={`Run ${cmd} command`}
              >
                $ {cmd}
              </button>
            ))}
          </div>

          <div className="terminal" role="region" aria-label="Interactive terminal">
            {/* Terminal header bar */}
            <div className="terminal-header" aria-hidden="true">
              <div className="terminal-dot" style={{ background: '#FF5F57' }} />
              <div className="terminal-dot" style={{ background: '#FEBC2E' }} />
              <div className="terminal-dot" style={{ background: '#28C840' }} />
              <span className="ml-3 text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                visitor@zakki.dev:~
              </span>
            </div>

            {/* Terminal body */}
            <div
              className="p-4 overflow-y-auto font-mono text-sm"
              style={{ height: '380px', background: '#0A0E14' }}
              onClick={() => inputRef.current?.focus()}
            >
              {entries.map(entry => (
                <div key={entry.id} className="mb-2">
                  {entry.content.split('\n').map((line, i) => (
                    <p
                      key={i}
                      style={{
                        color:
                          entry.type === 'input' ? 'var(--neon-cyan)' :
                          entry.type === 'error' ? '#EF4444' :
                          'var(--text-secondary)',
                        marginBottom: '1px',
                        lineHeight: '1.6',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                      }}
                    >
                      {line || '\u00A0'}
                    </p>
                  ))}
                </div>
              ))}

              {/* Input line */}
              <div className="flex items-center gap-2 mt-2">
                <span style={{ color: 'var(--neon-cyan)', userSelect: 'none' }}>visitor@zakki.dev:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent outline-none font-mono text-sm"
                  style={{ color: 'var(--text-primary)', caretColor: 'var(--neon-cyan)' }}
                  placeholder={t('terminal.placeholder')}
                  aria-label="Terminal command input"
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
              <div ref={bottomRef} />
            </div>
          </div>

          <p className="text-xs text-center mt-3" style={{ color: 'var(--text-secondary)' }}>
            Use ↑↓ for history • Tab for autocomplete • This is a safe frontend simulation
          </p>
        </motion.div>
      </div>
    </section>
  )
}
