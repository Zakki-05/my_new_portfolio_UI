// ==================== PROFILE TYPES ====================
export interface Profile {
  name: string
  fullName: string
  title: string
  tagline: string
  email: string
  phone?: string // configurable visibility
  location: string
  about: string[]
  currentRole: string
  currentCompany: string
  github: string
  linkedin: string
  portfolioUrl: string
  availability: {
    openToWork: boolean
    openToFreelance: boolean
    status: string
  }
}

// ==================== SKILL TYPES ====================
export interface Skill {
  name: string
  category: string
  level: 'learning' | 'familiar' | 'proficient'
  icon?: string
  color?: string
}

export interface SkillCategory {
  id: string
  name: string
  nameTA?: string
  icon: string
  skills: Skill[]
}

// ==================== EXPERIENCE TYPES ====================
export interface Experience {
  id: string
  title: string
  company: string
  companyUrl?: string
  location: string
  startDate: string
  endDate: string | null
  current: boolean
  type: 'fulltime' | 'internship' | 'freelance' | 'contract'
  description: string
  responsibilities: string[]
  technologies: string[]
}

// ==================== EDUCATION TYPES ====================
export interface Education {
  id: string
  degree: string
  field: string
  institution: string
  institutionUrl?: string
  location: string
  startYear: number
  endYear: number | null
  current: boolean
  status: 'completed' | 'pursuing'
  description?: string
  highlights?: string[]
  subjects?: string[]
}

// ==================== PROJECT TYPES ====================
export interface Project {
  id: string
  slug: string
  title: string
  subtitle?: string
  category: string
  description: string
  longDescription?: string
  featured: boolean
  flagship?: boolean
  status: 'live' | 'development' | 'archived'
  liveUrl?: string
  frontendRepo?: string
  backendRepo?: string
  githubUrl?: string
  technologies: string[]
  features: string[]
  challenges?: string[]
  learnings?: string[]
  images?: string[]
  thumbnail?: string
  architectureDiagram?: string
  order: number
}

// ==================== BLOG TYPES ====================
export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  tags: string[]
  category: string
  readingTime: number
  publishedAt: string | null
  draft: boolean
  coverImage?: string
}

// ==================== CONTACT TYPES ====================
export interface ContactForm {
  name: string
  email: string
  subject: string
  inquiryType: InquiryType
  message: string
  honeypot?: string
}

export type InquiryType =
  | 'job_opportunity'
  | 'freelance_project'
  | 'collaboration'
  | 'technical_discussion'
  | 'general_inquiry'

// ==================== GITHUB TYPES ====================
export interface GitHubStats {
  username: string
  name: string
  bio: string
  avatarUrl: string
  publicRepos: number
  followers: number
  following: number
  totalStars: number
  profileUrl: string
  repositories: GitHubRepo[]
}

export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  url: string
  stars: number
  forks: number
  language: string | null
  topics: string[]
  updatedAt: string
  isPrivate: boolean
}

// ==================== CHAT TYPES ====================
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  isStreaming?: boolean
  error?: boolean
}

// ==================== THEME TYPES ====================
export type Theme = 'dark' | 'light' | 'system'
export type Language = 'en' | 'ta'

// ==================== ANALYTICS TYPES ====================
export interface AnalyticsEvent {
  eventType: string
  pagePath?: string
  projectSlug?: string
  metadata?: Record<string, string>
}

// ==================== API RESPONSE TYPES ====================
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface ApiError {
  detail: string
  status: number
}

// ==================== CERTIFICATION TYPES ====================
export interface Certification {
  id: string
  title: string
  issuer: string
  issueDate: string
  credentialUrl?: string
  image?: string
  verified: boolean
}

// ==================== ACHIEVEMENT TYPES ====================
export interface Achievement {
  id: string
  title: string
  description: string
  date?: string
  icon: string
  verified: boolean
}

// ==================== SERVICE TYPES ====================
export interface Service {
  id: string
  title: string
  description: string
  features: string[]
  icon: string
  available: boolean
}

import type { ReactNode } from 'react'

// ==================== TERMINAL TYPES ====================
export interface TerminalCommand {
  input: string
  output: string | ReactNode
  timestamp: Date
}
