// Application configuration
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  portfolioUrl: import.meta.env.VITE_PORTFOLIO_URL || 'https://dev-zakki.vercel.app/',
  enableAiChat: import.meta.env.VITE_ENABLE_AI_CHAT !== 'false',
  enableVoice: import.meta.env.VITE_ENABLE_VOICE !== 'false',
  enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
  showPhone: import.meta.env.VITE_SHOW_PHONE === 'true',
  githubUsername: 'Zakki-05',
  
  // Feature flags
  features: {
    terminal: true,
    playground: true,
    blog: true,
    pwa: true,
    multiLanguage: true,
    threeJs: true,
    commandPalette: true,
  },

  // Animation settings
  animation: {
    defaultDuration: 0.6,
    staggerDelay: 0.1,
    ease: [0.22, 1, 0.36, 1],
  },

  // Contact
  contact: {
    email: 'zakkiadnan05@gmail.com',
    phone: '+91 93429 54510',
    web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  },

  // Social links
  social: {
    github: 'https://github.com/Zakki-05',
    linkedin: 'https://www.linkedin.com/in/mohammed-zakki-adnan-p/',
  },
} as const

export type Config = typeof config
