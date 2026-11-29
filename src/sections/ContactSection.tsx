import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useInView } from 'react-intersection-observer'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, Mail, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { Github, Linkedin } from '../components/common/BrandIcons'
import { profile } from '../content/profile'
import { config } from '../config'
import { copyToClipboard } from '../utils'
import type { InquiryType } from '../types'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(200),
  inquiryType: z.enum(['job_opportunity', 'freelance_project', 'collaboration', 'technical_discussion', 'general_inquiry']),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
  honeypot: z.string().max(0, 'Bot detected'), // honeypot field
})

type ContactFormData = z.infer<typeof contactSchema>

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

export default function ContactSection() {
  const { t } = useTranslation()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')
  const [emailCopied, setEmailCopied] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { inquiryType: 'general_inquiry' },
  })

  const onSubmit = async (data: ContactFormData) => {
    // Honeypot check
    if (data.honeypot) return
    setSubmitStatus('loading')
    try {
      if (config.contact.web3formsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: config.contact.web3formsKey,
            subject: `[ZAKKI.DEV] ${data.subject}`,
            from_name: 'ZAKKI.DEV Portfolio',
            name: data.name,
            email: data.email,
            replyto: data.email,
            inquiry_type: data.inquiryType,
            message: data.message,
          }),
        })
        const json = await res.json()
        if (!res.ok || !json.success) throw new Error(json.message || 'Email delivery error')
      } else if (config.apiBaseUrl) {
        const res = await fetch(`${config.apiBaseUrl}/api/v1/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        })
        if (!res.ok) throw new Error('API error')
      } else {
        // Fallback: open mail client
        const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`)}`
        window.open(mailtoUrl)
      }
      setSubmitStatus('success')
      reset()
    } catch {
      setSubmitStatus('error')
    }
  }

  const handleCopyEmail = async () => {
    await copyToClipboard(profile.email)
    setEmailCopied(true)
    setTimeout(() => setEmailCopied(false), 2000)
  }

  const inputStyle = {
    background: 'var(--bg-primary)',
    border: '1px solid rgba(37,99,235,0.2)',
    color: 'var(--text-primary)',
    borderRadius: '12px',
    padding: '12px 16px',
    width: '100%',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
  }

  const INQUIRY_TYPES: { value: InquiryType; labelKey: string }[] = [
    { value: 'job_opportunity', labelKey: 'contact.types.job_opportunity' },
    { value: 'freelance_project', labelKey: 'contact.types.freelance_project' },
    { value: 'collaboration', labelKey: 'contact.types.collaboration' },
    { value: 'technical_discussion', labelKey: 'contact.types.technical_discussion' },
    { value: 'general_inquiry', labelKey: 'contact.types.general_inquiry' },
  ]

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span
              className="inline-block text-sm font-mono font-medium px-3 py-1 rounded-full mb-4"
              style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', color: 'var(--electric-blue)' }}
            >
              07. {t('contact.title')}
            </span>
            <h2 id="contact-heading" className="text-3xl sm:text-4xl lg:text-5xl font-space font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('contact.subtitle')}
            </h2>
            <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Whether you have a job opportunity, freelance project, or just want to say hello — my inbox is always open.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Direct email */}
              <div
                className="p-5 rounded-2xl"
                style={{ background: 'var(--bg-surface)', border: '1px solid rgba(37,99,235,0.1)' }}
              >
                <h3 className="font-space font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Direct Contact
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={handleCopyEmail}
                    className="w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:scale-105 text-left"
                    style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.15)' }}
                    aria-label={emailCopied ? t('common.emailCopied') : t('common.copyEmail')}
                  >
                    <Mail size={18} className="shrink-0" style={{ color: 'var(--electric-blue)' }} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Email</p>
                      <p className="text-sm font-mono font-medium break-all" style={{ color: 'var(--text-primary)' }}>
                        {profile.email}
                      </p>
                    </div>
                    {emailCopied && (
                      <CheckCircle2 size={16} className="ml-auto" style={{ color: 'var(--success)' }} />
                    )}
                  </button>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:scale-105"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
                    aria-label="GitHub profile"
                  >
                    <Github size={18} style={{ color: 'var(--text-secondary)' }} />
                    <div>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>GitHub</p>
                      <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Zakki-05</p>
                    </div>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:scale-105"
                    style={{ background: 'rgba(10,102,194,0.08)', border: '1px solid rgba(10,102,194,0.15)' }}
                    aria-label="LinkedIn profile"
                  >
                    <Linkedin size={18} className="shrink-0" style={{ color: '#0A66C2' }} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>LinkedIn</p>
                      <p className="text-sm font-medium break-all" style={{ color: 'var(--text-primary)' }}>mohammed-zakki-adnan-p</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Availability */}
              <div
                className="p-5 rounded-2xl"
                style={{ background: 'var(--bg-surface)', border: '1px solid rgba(37,99,235,0.1)' }}
              >
                <h3 className="font-space font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Availability</h3>
                <div className="space-y-2">
                  <div className="availability-badge">
                    <span className="dot" aria-hidden="true" />
                    {t('common.openToWork')}
                  </div>
                  <div className="availability-badge" style={{ color: 'var(--electric-blue)', background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.3)' }}>
                    <span className="dot" aria-hidden="true" style={{ background: 'var(--electric-blue)' }} />
                    {t('common.availableFreelance')}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              <div
                className="p-6 rounded-2xl"
                style={{ background: 'var(--bg-surface)', border: '1px solid rgba(37,99,235,0.1)' }}
              >
                {submitStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle2 size={48} className="mx-auto mb-4" style={{ color: 'var(--success)' }} />
                    <h3 className="font-space font-bold text-xl mb-2" style={{ color: 'var(--text-primary)' }}>Message Sent!</h3>
                    <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>{t('contact.success')}</p>
                    <button
                      onClick={() => setSubmitStatus('idle')}
                      className="px-6 py-2 rounded-lg text-sm font-medium"
                      style={{ background: 'var(--electric-blue)', color: 'white' }}
                    >
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    aria-label="Contact form"
                  >
                    {/* Honeypot — hidden from humans */}
                    <div className="hidden" aria-hidden="true">
                      <input {...register('honeypot')} tabIndex={-1} autoComplete="off" />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                          {t('contact.name')} <span aria-label="required">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          autoComplete="name"
                          {...register('name')}
                          style={inputStyle}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && <p id="name-error" className="mt-1 text-xs" style={{ color: '#EF4444' }} role="alert">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                          {t('contact.email')} <span aria-label="required">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          {...register('email')}
                          style={inputStyle}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          aria-invalid={!!errors.email}
                        />
                        {errors.email && <p id="email-error" className="mt-1 text-xs" style={{ color: '#EF4444' }} role="alert">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                          {t('contact.subject')} <span aria-label="required">*</span>
                        </label>
                        <input
                          id="subject"
                          type="text"
                          {...register('subject')}
                          style={inputStyle}
                          aria-describedby={errors.subject ? 'subject-error' : undefined}
                          aria-invalid={!!errors.subject}
                        />
                        {errors.subject && <p id="subject-error" className="mt-1 text-xs" style={{ color: '#EF4444' }} role="alert">{errors.subject.message}</p>}
                      </div>
                      <div>
                        <label htmlFor="inquiryType" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                          {t('contact.inquiryType')} <span aria-label="required">*</span>
                        </label>
                        <select
                          id="inquiryType"
                          {...register('inquiryType')}
                          style={{ ...inputStyle, appearance: 'none' }}
                        >
                          {INQUIRY_TYPES.map(type => (
                            <option key={type.value} value={type.value}>
                              {t(type.labelKey)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mb-6">
                      <label htmlFor="message" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                        {t('contact.message')} <span aria-label="required">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={6}
                        {...register('message')}
                        style={{ ...inputStyle, resize: 'vertical' }}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        aria-invalid={!!errors.message}
                      />
                      {errors.message && <p id="message-error" className="mt-1 text-xs" style={{ color: '#EF4444' }} role="alert">{errors.message.message}</p>}
                    </div>

                    {submitStatus === 'error' && (
                      <div
                        className="flex items-center gap-2 p-3 rounded-xl mb-4"
                        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444' }}
                        role="alert"
                      >
                        <AlertCircle size={16} />
                        <span className="text-sm">{t('contact.error')}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitStatus === 'loading'}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                      style={{
                        background: 'linear-gradient(135deg, var(--electric-blue), var(--violet))',
                        color: 'white',
                        boxShadow: '0 0 20px rgba(37,99,235,0.3)',
                      }}
                      aria-label={submitStatus === 'loading' ? t('contact.sending') : t('contact.send')}
                    >
                      {submitStatus === 'loading' ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          {t('contact.sending')}
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          {t('contact.send')}
                        </>
                      )}
                    </button>

                    <p className="mt-3 text-xs text-center" style={{ color: 'var(--text-secondary)' }}>
                      No spam. Your information is used only to respond to your inquiry.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
