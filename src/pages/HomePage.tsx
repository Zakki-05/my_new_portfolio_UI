import React, { Suspense } from 'react'
import HeroSection from '../sections/HeroSection'
import AboutSection from '../sections/AboutSection'
import SkillsSection from '../sections/SkillsSection'
import ExperienceSection from '../sections/ExperienceSection'
import EducationSection from '../sections/EducationSection'
import ProjectsSection from '../sections/ProjectsSection'
import GitHubSection from '../sections/GitHubSection'
import TerminalSection from '../sections/TerminalSection'
import ContactSection from '../sections/ContactSection'
import FooterSection from '../sections/FooterSection'
import AchievementsSection from '../sections/AchievementsSection'
import { APIPlayground } from '../components/playground/APIPlayground'

// Lazy load non-critical sections
const BlogSection = React.lazy(() => import('../sections/BlogSection'))

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ProjectsSection />
      <GitHubSection />
      <AchievementsSection />
      <APIPlayground />
      <TerminalSection />
      <Suspense fallback={<div className="section-padding" style={{ background: 'var(--bg-primary)' }} />}>
        <BlogSection />
      </Suspense>
      <ContactSection />
      <FooterSection />
    </>
  )
}
