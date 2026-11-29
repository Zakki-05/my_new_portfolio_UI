import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MessageCircle, X, Send, Mic, MicOff, Volume2, VolumeX, RotateCcw, StopCircle, Copy, Check, Sparkles } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { useChat, SUGGESTED_QUESTIONS } from '../../contexts/ChatContext'
import { cn } from '../../utils'

interface SpeechRecognitionInstance {
  lang: string
  interimResults: boolean
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 p-3" aria-label="AI is thinking">
      {[0, 0.2, 0.4].map((delay, i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full"
          style={{ background: 'var(--electric-blue)' }}
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, delay }}
        />
      ))}
    </div>
  )
}

function MessageBubble({ message }: { message: ReturnType<typeof useChat>['messages'][0] }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div
          className="chat-bubble-user max-w-[80%]"
          style={{ fontSize: '14px', lineHeight: '1.6' }}
        >
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex items-center gap-2 mb-1">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ background: 'linear-gradient(135deg, var(--electric-blue), var(--violet))', color: 'white' }}
          aria-hidden="true"
        >
          Z
        </div>
        <span className="text-xs font-medium" style={{ color: 'var(--electric-blue)' }}>Zakki AI</span>
      </div>
      <div className="chat-bubble-ai max-w-[85%]">
        {message.isStreaming && !message.content ? (
          <TypingIndicator />
        ) : (
          <div className="prose-custom text-sm" style={{ color: 'var(--text-primary)', lineHeight: '1.6' }}>
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        )}
      </div>
      {message.content && !message.isStreaming && (
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs px-2 py-0.5 rounded transition-colors duration-150"
          style={{ color: 'var(--text-secondary)' }}
          aria-label="Copy response"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      )}
    </div>
  )
}

export default function ChatBot() {
  const { t } = useTranslation()
  const { messages, isLoading, isOpen, isMuted, sendMessage, clearMessages, toggleChat, closeChat, toggleMute, stopGeneration } = useChat()
  const [input, setInput] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [voiceSupported, setVoiceSupported] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)

  // Check voice support
  useEffect(() => {
    setVoiceSupported('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
  }, [])

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Focus input when opened
  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300)
  }, [isOpen])

  // TTS
  useEffect(() => {
    if (isMuted || !messages.length) return
    const last = messages[messages.length - 1]
    if (last.role === 'assistant' && !last.isStreaming && last.content) {
      const utterance = new SpeechSynthesisUtterance(last.content.replace(/[*#`]/g, ''))
      utterance.rate = 1.0
      utterance.pitch = 1.0
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
    }
  }, [messages, isMuted])

  const handleSend = () => {
    if (!input.trim() || isLoading) return
    sendMessage(input.trim())
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleVoice = () => {
    if (!voiceSupported) return
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
      return
    }
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance
    }
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition
    if (!SpeechRec) return
    const recognition = new SpeechRec()
    recognition.lang = t('nav.home') === 'முகப்பு' ? 'ta-IN' : 'en-US'
    recognition.interimResults = false
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript
      setInput(transcript)
      setIsListening(false)
    }
    recognition.onerror = () => setIsListening(false)
    recognition.onend = () => setIsListening(false)
    recognitionRef.current = recognition
    recognition.start()
    setIsListening(true)
  }

  return (
    <>
      {/* Floating launcher */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={toggleChat}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, var(--electric-blue), var(--violet))',
              boxShadow: '0 0 30px rgba(37,99,235,0.4)',
            }}
            aria-label="Open AI Assistant"
            aria-expanded={isOpen}
          >
            <MessageCircle size={24} color="white" />
            {/* Pulse ring */}
            <span
              className="absolute inset-0 rounded-full animate-ping"
              style={{ background: 'rgba(37,99,235,0.3)' }}
              aria-hidden="true"
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-6 sm:right-6 z-50 flex flex-col rounded-2xl overflow-hidden shadow-2xl sm:w-[400px]"
            style={{
              height: 'min(calc(100dvh - 5rem), 620px)',
              background: 'var(--bg-secondary)',
              border: '1px solid rgba(37,99,235,0.2)',
              boxShadow: '0 0 60px rgba(37,99,235,0.1)',
            }}
            role="dialog"
            aria-label="AI Assistant"
            aria-modal="true"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{
                background: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(139,92,246,0.1))',
                borderBottom: '1px solid rgba(37,99,235,0.15)',
              }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ background: 'linear-gradient(135deg, var(--electric-blue), var(--violet))', color: 'white' }}
                  aria-hidden="true"
                >
                  Z
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{t('chat.title')}</p>
                  <p className="text-xs flex items-center gap-1" style={{ color: 'var(--success)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" aria-hidden="true" />
                    Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    onClick={clearMessages}
                    className="p-1.5 rounded-lg transition-colors hover:bg-white/5"
                    style={{ color: 'var(--text-secondary)' }}
                    aria-label="Clear conversation"
                    title="Clear conversation"
                  >
                    <RotateCcw size={16} />
                  </button>
                )}
                <button
                  onClick={toggleMute}
                  className="p-1.5 rounded-lg transition-colors hover:bg-white/5"
                  style={{ color: 'var(--text-secondary)' }}
                  aria-label={isMuted ? t('chat.unmute') : t('chat.mute')}
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <button
                  onClick={closeChat}
                  className="p-1.5 rounded-lg transition-colors hover:bg-white/5"
                  style={{ color: 'var(--text-secondary)' }}
                  aria-label={t('common.close')}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4"
              role="log"
              aria-label="Chat messages"
              aria-live="polite"
            >
              {messages.length === 0 && (
                <div className="space-y-4">
                  {/* Welcome */}
                  <div className="chat-bubble-ai">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={16} style={{ color: 'var(--electric-blue)' }} />
                      <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        Hi! I'm Zakki's AI assistant 👋
                      </span>
                    </div>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                      Ask me anything about Mohammad Zakki Adnaan P — his skills, projects, experience, or how to get in touch.
                    </p>
                  </div>

                  {/* Suggested questions */}
                  <div>
                    <p className="text-xs mb-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                      {t('chat.suggested')}:
                    </p>
                    <div className="flex flex-col gap-2">
                      {SUGGESTED_QUESTIONS.slice(0, 4).map(q => (
                        <button
                          key={q}
                          onClick={() => sendMessage(q)}
                          className="text-left text-xs px-3 py-2 rounded-xl transition-all duration-200 hover:scale-105"
                          style={{
                            background: 'rgba(37,99,235,0.08)',
                            border: '1px solid rgba(37,99,235,0.15)',
                            color: 'var(--electric-blue)',
                          }}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    ⚠️ {t('chat.disclaimer')}
                  </p>
                </div>
              )}

              {messages.map(msg => (
                <MessageBubble key={msg.id} message={msg} />
              ))}

              {isLoading && messages.every(m => !m.isStreaming) && (
                <div className="chat-bubble-ai">
                  <TypingIndicator />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input area */}
            <div
              className="p-3"
              style={{ borderTop: '1px solid rgba(37,99,235,0.1)', background: 'var(--bg-primary)' }}
            >
              <div
                className="flex items-center gap-2 rounded-xl px-3 py-2"
                style={{ background: 'var(--bg-surface)', border: '1px solid rgba(37,99,235,0.15)' }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t('chat.placeholder')}
                  className="flex-1 text-sm bg-transparent outline-none"
                  style={{ color: 'var(--text-primary)' }}
                  aria-label="Message input"
                  disabled={isLoading}
                  maxLength={500}
                />
                <div className="flex items-center gap-1">
                  {isLoading && (
                    <button
                      onClick={stopGeneration}
                      className="p-1.5 rounded-lg"
                      style={{ color: '#EF4444' }}
                      aria-label="Stop generation"
                      title="Stop"
                    >
                      <StopCircle size={16} />
                    </button>
                  )}
                  {voiceSupported && (
                    <button
                      onClick={handleVoice}
                      className={cn('p-1.5 rounded-lg transition-colors', isListening && 'animate-pulse')}
                      style={{ color: isListening ? '#EF4444' : 'var(--text-secondary)' }}
                      aria-label={isListening ? 'Stop recording' : 'Start voice input'}
                      title={isListening ? 'Stop recording' : 'Voice input'}
                    >
                      {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                    </button>
                  )}
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="p-1.5 rounded-lg transition-all duration-200 disabled:opacity-40"
                    style={{
                      background: input.trim() && !isLoading ? 'var(--electric-blue)' : 'transparent',
                      color: input.trim() && !isLoading ? 'white' : 'var(--text-secondary)',
                    }}
                    aria-label={t('chat.send')}
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
