import React, { createContext, useContext, useState, useCallback, useRef } from 'react'
import type { ChatMessage } from '../types'
import { generateId } from '../utils'
import { config } from '../config'
import { profile } from '../content/profile'
import { projects } from '../content/projects'
import { skillCategories } from '../content/profile/skills'
import { experiences } from '../content/profile/experience'
import { education } from '../content/profile/education'

interface ChatContextType {
  messages: ChatMessage[]
  isLoading: boolean
  isOpen: boolean
  isMuted: boolean
  sendMessage: (content: string) => Promise<void>
  clearMessages: () => void
  openChat: () => void
  closeChat: () => void
  toggleChat: () => void
  toggleMute: () => void
  stopGeneration: () => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

const SUGGESTED_QUESTIONS = [
  "Tell me about Zakki",
  "What are his backend development skills?",
  "Tell me about Nexora Workforce",
  "What is his experience at Colan Infotech?",
  "Where is he studying MCA & BCA?",
  "How can I contact him?",
]

function formatProjectResponse(p: typeof projects[number]): string {
  const links: string[] = []
  if (p.liveUrl) links.push(`🌐 **Live Demo:** ${p.liveUrl}`)
  if (p.githubUrl) links.push(`💻 **GitHub:** ${p.githubUrl}`)
  if (p.frontendRepo) links.push(`🎨 **Frontend Repo:** ${p.frontendRepo}`)
  if (p.backendRepo) links.push(`⚙️ **Backend Repo:** ${p.backendRepo}`)

  return (
    `**${p.title}** — *${p.subtitle}* (${p.status.toUpperCase()})\n\n` +
    `${p.longDescription || p.description}\n\n` +
    `**Tech Stack:** ${p.technologies.join(', ')}\n` +
    `**Key Features:**\n${p.features.map(f => `• ${f}`).join('\n')}` +
    (links.length ? `\n\n${links.join('\n')}` : '')
  )
}

/**
 * Retrieval-based local AI responder that inspects the full portfolio knowledge
 * (projects, skills, experience, education, profile) and avoids repeating a static fallback.
 */
function getSmartResponse(message: string): string {
  const raw = message.trim()
  const lower = raw.toLowerCase()

  // 1. Greetings
  if (/^(hi|hello|hey|hii+|hola|vanakkam|namaste|good\s*(morning|afternoon|evening)|yo)\b[!.?]*$/i.test(lower)) {
    return `Hello! 👋 I'm **Zakki AI**, trained on Mohammad Zakki Adnaan P's portfolio.\n\nYou can ask me specific questions like:\n• *"Tell me about Nexora Workforce"*\n• *"What does he do with FastAPI & Python?"*\n• *"Where is he working and studying?"*\n• *"How can I hire or contact him?"*`
  }

  // 2. Thanks / closing
  if (/^(thanks|thank you|thx|ok|okay|cool|nice|great|awesome|bye|goodbye)[!.?]*$/i.test(lower)) {
    return `You're welcome! 😊 Feel free to explore the projects above or reach out directly at **${profile.email}** if you'd like to connect with Zakki.`
  }

  // 3. Specific project matching (checks each of the 8 projects)
  for (const project of projects) {
    const titleLower = project.title.toLowerCase()
    const slugWords = project.slug.split('-')
    const matchedTitle = lower.includes(titleLower)
    const matchedSlug =
      (project.id === 'nexora-workforce' && (lower.includes('nexora') || lower.includes('workforce') || lower.includes('employee management'))) ||
      (project.id === 'pernambut-hub' && (lower.includes('pernambut hub') || lower.includes('problem') || lower.includes('reporter'))) ||
      (project.id === 'jobflow' && (lower.includes('jobflow') || lower.includes('job tracker') || lower.includes('application track'))) ||
      (project.id === 'expense-tracker' && (lower.includes('expense') || lower.includes('finance'))) ||
      (project.id === 'pernambut-connect' && lower.includes('pernambut connect')) ||
      (project.id === 'ecommerce-app' && (lower.includes('e-commerce') || lower.includes('ecommerce') || lower.includes('shopping'))) ||
      (project.id === 'shoes-website' && (lower.includes('shoe') || lower.includes('sneaker'))) ||
      (project.id === 'al-huda-school' && (lower.includes('al huda') || lower.includes('al-huda') || lower.includes('school'))) ||
      slugWords.every(w => w.length > 3 && lower.includes(w))

    if (matchedTitle || matchedSlug) {
      return formatProjectResponse(project)
    }
  }

  // 4. Specific technology / stack questions
  const allSkills = skillCategories.flatMap(c => c.skills)
  const matchedSkills = allSkills.filter(s => {
    const n = s.name.toLowerCase().replace('.js', '')
    return lower.includes(n) || (n === 'postgresql' && lower.includes('postgres'))
  })
  if (matchedSkills.length > 0 && !lower.includes('all skill')) {
    const primary = matchedSkills[0]
    const relatedProjects = projects.filter(p =>
      p.technologies.some(t => t.toLowerCase().includes(primary.name.toLowerCase().replace('.js', '')))
    )
    const projNote = relatedProjects.length
      ? `\n\n**Projects using ${primary.name}:** ${relatedProjects.map(p => p.title).join(', ')}.`
      : ''
    return (
      `Yes — Zakki works with **${matchedSkills.map(s => s.name).join(', ')}** (${primary.level} level).` +
      projNote
    )
  }

  // 5. Learning / future goals
  if (lower.includes('learn') || lower.includes('future') || lower.includes('goal') || lower.includes('improving')) {
    const learning = skillCategories.find(c => c.id === 'learning')?.skills.map(s => s.name) ?? []
    return `Zakki is continuously leveling up in **${learning.join(', ')}**, alongside pursuing his **Online MCA at SRMIST** (2026–2028) and building production backend APIs at Colan Infotech.`
  }

  // 6. Specific Education (SRMIST / MCA / Islamiah / BCA)
  if (lower.includes('srm') || lower.includes('mca') || lower.includes('master')) {
    const mca = education.find(e => e.id === 'mca-srmist')
    if (mca) {
      return `Zakki is currently pursuing his **${mca.degree}** (${mca.startYear}–${mca.endYear}, ${mca.location}) at **${mca.institution}**.\n\n${mca.description}`
    }
  }
  if (lower.includes('islamiah') || lower.includes('bca') || lower.includes('bachelor') || lower.includes('vaniyambadi')) {
    const bca = education.find(e => e.id === 'bca-islamiah')
    if (bca) {
      return `Zakki completed his **${bca.degree}** (${bca.startYear}–${bca.endYear}) at **${bca.institution}** in ${bca.location}.\n\n${bca.description}`
    }
  }
  if (lower.includes('educat') || lower.includes('degree') || lower.includes('college') || lower.includes('university') || lower.includes('study')) {
    return education
      .map(e => `• **${e.degree}** — ${e.institution} (${e.startYear}–${e.endYear}, ${e.status})`)
      .join('\n')
  }

  // 7. Experience / Colan Infotech / AspiraSys / Internship
  if (lower.includes('colan') || lower.includes('aspirasys') || lower.includes('intern') || lower.includes('experience') || lower.includes('job') || lower.includes('work') || lower.includes('company') || lower.includes('career')) {
    const expText = experiences
      .map(e => `• **${e.title}** at **${e.company}** (${e.id === 'colan-intern' ? '4-month internship' : e.type === 'internship' ? 'Internship' : 'Oct 2026 – Present'}) — ${e.description}`)
      .join('\n\n')
    return `Here is Zakki's professional experience:\n\n${expText}`
  }

  // 8. Skills overview (backend / frontend / database)
  if (lower.includes('backend')) {
    const backend = skillCategories.find(c => c.id === 'backend')?.skills.map(s => s.name) ?? []
    const db = skillCategories.find(c => c.id === 'database')?.skills.map(s => s.name) ?? []
    return `Zakki's **Backend & Database** stack includes: **${[...backend, ...db].join(', ')}**.\n\nHe builds REST APIs with FastAPI & Pydantic, models relational databases with SQLAlchemy & PostgreSQL, and tests endpoints with Postman & Pytest.`
  }
  if (lower.includes('frontend') || lower.includes('ui') || lower.includes('3d')) {
    const frontend = skillCategories.find(c => c.id === 'frontend')?.skills.map(s => s.name) ?? []
    return `On the **Frontend**, Zakki builds responsive interfaces with **${frontend.join(', ')}**, along with interactive 3D scenes using **Three.js / React Three Fiber** and animations with **Framer Motion** and **GSAP**.`
  }
  if (lower.includes('skill') || lower.includes('tech') || lower.includes('stack') || lower.includes('know')) {
    return skillCategories
      .map(c => `**${c.name}:** ${c.skills.map(s => s.name).join(', ')}`)
      .join('\n\n')
  }

  // 9. Projects overview
  if (lower.includes('project') || lower.includes('portfolio') || lower.includes('built') || lower.includes('app')) {
    return (
      `Zakki has built **${projects.length} projects** across full-stack, backend, and frontend:\n\n` +
      projects.map((p, i) => `${i + 1}. **${p.title}** — ${p.subtitle} *(${p.technologies.slice(0, 3).join(', ')})*`).join('\n') +
      `\n\nAsk me about any specific project (e.g., *"Tell me about Nexora Workforce"*) for its features and links!`
    )
  }

  // 10. Location / Remote / Relocation
  if (lower.includes('locat') || lower.includes('where') || lower.includes('pernambut') || lower.includes('tamil nadu') || lower.includes('india') || lower.includes('remote') || lower.includes('relocat')) {
    return `Zakki is based in **${profile.location}** and is open to **remote**, **hybrid**, and **on-site** opportunities for Python Backend or Full Stack Developer roles.`
  }

  // 11. Availability / Hiring / Freelance / Resume
  if (lower.includes('available') || lower.includes('hire') || lower.includes('freelance') || lower.includes('open to') || lower.includes('resume') || lower.includes('cv')) {
    return `Yes! Zakki is **open to full-time roles and freelance collaborations** (Python Backend Developer, FastAPI Developer, Full Stack Developer).\n\n📧 Email him at **${profile.email}** or connect on LinkedIn (**${profile.linkedin}**) to request his latest resume or discuss an opportunity.`
  }

  // 12. Contact / GitHub / LinkedIn
  if (lower.includes('contact') || lower.includes('reach') || lower.includes('email') || lower.includes('github') || lower.includes('linkedin')) {
    return `You can connect with Zakki here:\n• 📧 **Email:** ${profile.email}\n• 💻 **GitHub:** ${profile.github}\n• 🔗 **LinkedIn:** ${profile.linkedin}\n\nOr use the **Contact Form** at the bottom of this page!`
  }

  // 13. About Zakki / Who is he
  if (lower.includes('zakki') || lower.includes('about') || lower.includes('who') || lower.includes('intro')) {
    return `**${profile.fullName}** is a **${profile.title}** based in ${profile.location}.\n\n${profile.about[0]}\n\n${profile.about[2]}`
  }

  // 14. Meta question about this AI or portfolio
  if (lower.includes('how') && (lower.includes('built') || lower.includes('made') || lower.includes('work') || lower.includes('ai'))) {
    return `This portfolio (**ZAKKI.DEV**) is built with **React, TypeScript, Tailwind CSS, Three.js, Framer Motion, and GSAP** on the frontend, paired with a **FastAPI + PostgreSQL** backend. Ask Zakki AI uses retrieval-based portfolio knowledge with optional LLM streaming!`
  }

  // 15. Smart contextual fallback — acknowledges the user's actual query instead of repeating a fixed menu
  return (
    `I searched Zakki's portfolio for *"${raw}"*, but I don't have specific details on that exact topic.\n\n` +
    `I can answer questions about his **8 projects** (like *Nexora Workforce*, *JobFlow*, *Pernambut Hub*), **Python/FastAPI/React skills**, **Colan Infotech experience**, **SRMIST MCA & Islamiah College BCA**, or **contact details** (${profile.email}). What would you like to explore?`
  )
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMsg])
    setIsLoading(true)

    const assistantId = generateId()
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isStreaming: true,
    }
    setMessages(prev => [...prev, assistantMsg])

    // Try backend if configured
    if (config.apiBaseUrl && config.enableAiChat) {
      abortRef.current = new AbortController()
      try {
        const res = await fetch(`${config.apiBaseUrl}/api/v1/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: content.trim(), history: [] }),
          signal: abortRef.current.signal,
        })

        if (res.ok && res.body) {
          const reader = res.body.getReader()
          const decoder = new TextDecoder()
          let accumulated = ''

          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            const chunk = decoder.decode(value, { stream: true })
            const lines = chunk.split('\n')
            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6)
                if (data === '[DONE]') break
                try {
                  const parsed = JSON.parse(data)
                  if (parsed.content) {
                    accumulated += parsed.content
                    setMessages(prev =>
                      prev.map(m => (m.id === assistantId ? { ...m, content: accumulated } : m))
                    )
                  }
                } catch {}
              }
            }
          }
          setMessages(prev =>
            prev.map(m => (m.id === assistantId ? { ...m, isStreaming: false } : m))
          )
          setIsLoading(false)
          return
        }
      } catch (err: unknown) {
        if ((err as Error).name === 'AbortError') {
          setMessages(prev =>
            prev.map(m => (m.id === assistantId ? { ...m, isStreaming: false } : m))
          )
          setIsLoading(false)
          return
        }
      }
    }

    // Smart retrieval fallback
    const reply = getSmartResponse(content)
    const words = reply.split(' ')
    let displayed = ''
    for (let i = 0; i < words.length; i++) {
      await new Promise(r => setTimeout(r, 18))
      displayed += (i === 0 ? '' : ' ') + words[i]
      setMessages(prev =>
        prev.map(m => (m.id === assistantId ? { ...m, content: displayed } : m))
      )
    }
    setMessages(prev =>
      prev.map(m => (m.id === assistantId ? { ...m, isStreaming: false } : m))
    )
    setIsLoading(false)
  }, [isLoading])

  const clearMessages = useCallback(() => setMessages([]), [])
  const openChat = useCallback(() => setIsOpen(true), [])
  const closeChat = useCallback(() => setIsOpen(false), [])
  const toggleChat = useCallback(() => setIsOpen(p => !p), [])
  const toggleMute = useCallback(() => setIsMuted(p => !p), [])
  const stopGeneration = useCallback(() => {
    abortRef.current?.abort()
    setIsLoading(false)
    setMessages(prev => prev.map(m => m.isStreaming ? { ...m, isStreaming: false } : m))
  }, [])

  return (
    <ChatContext.Provider value={{
      messages, isLoading, isOpen, isMuted,
      sendMessage, clearMessages, openChat, closeChat, toggleChat, toggleMute, stopGeneration,
    }}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error('useChat must be used within ChatProvider')
  return ctx
}

export { SUGGESTED_QUESTIONS }
