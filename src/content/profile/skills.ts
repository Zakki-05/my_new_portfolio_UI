import type { SkillCategory } from '../../types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    nameTA: 'நிரலாக்க மொழிகள்',
    icon: '{ }',
    skills: [
      { name: 'Python', category: 'languages', level: 'proficient', color: '#3776AB' },
      { name: 'JavaScript', category: 'languages', level: 'familiar', color: '#F7DF1E' },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend Development',
    nameTA: 'முன்நிலை மேம்பாடு',
    icon: '🎨',
    skills: [
      { name: 'HTML5', category: 'frontend', level: 'proficient', color: '#E34F26' },
      { name: 'CSS3', category: 'frontend', level: 'proficient', color: '#1572B6' },
      { name: 'React.js', category: 'frontend', level: 'familiar', color: '#61DAFB' },
      { name: 'Tailwind CSS', category: 'frontend', level: 'familiar', color: '#06B6D4' },
      { name: 'Responsive Web Design', category: 'frontend', level: 'familiar', color: '#38BDF8' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend Development',
    nameTA: 'பின்நிலை மேம்பாடு',
    icon: '⚙️',
    skills: [
      { name: 'FastAPI', category: 'backend', level: 'proficient', color: '#009688' },
      { name: 'Django', category: 'backend', level: 'familiar', color: '#092E20' },
      { name: 'REST API Development', category: 'backend', level: 'proficient', color: '#FF6B6B' },
      { name: 'CRUD Operations', category: 'backend', level: 'proficient', color: '#4CAF50' },
      { name: 'Pydantic', category: 'backend', level: 'proficient', color: '#E92063' },
      { name: 'SQLAlchemy', category: 'backend', level: 'familiar', color: '#D71F00' },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    nameTA: 'தரவுத்தளங்கள்',
    icon: '🗄️',
    skills: [
      { name: 'PostgreSQL', category: 'databases', level: 'familiar', color: '#336791' },
      { name: 'MySQL', category: 'databases', level: 'familiar', color: '#4479A1' },
    ],
  },
  {
    id: 'auth',
    name: 'Authentication & Security',
    nameTA: 'அங்கீகாரம் & பாதுகாப்பு',
    icon: '🔐',
    skills: [
      { name: 'JWT Authentication', category: 'auth', level: 'familiar', color: '#D63AFF' },
      { name: 'Password Hashing Concepts', category: 'auth', level: 'familiar', color: '#FF6900' },
      { name: 'RBAC Concepts', category: 'auth', level: 'familiar', color: '#00D4AA' },
    ],
  },
  {
    id: 'tools',
    name: 'Developer Tools',
    nameTA: 'டெவலப்பர் கருவிகள்',
    icon: '🛠️',
    skills: [
      { name: 'Git', category: 'tools', level: 'familiar', color: '#F05032' },
      { name: 'GitHub', category: 'tools', level: 'familiar', color: '#181717' },
      { name: 'VS Code', category: 'tools', level: 'proficient', color: '#007ACC' },
      { name: 'Postman', category: 'tools', level: 'familiar', color: '#FF6C37' },
    ],
  },
  {
    id: 'concepts',
    name: 'Technical Concepts',
    nameTA: 'தொழில்நுட்ப கருத்துக்கள்',
    icon: '💡',
    skills: [
      { name: 'API Integration', category: 'concepts', level: 'familiar', color: '#2563EB' },
      { name: 'CORS', category: 'concepts', level: 'familiar', color: '#22D3EE' },
      { name: 'Database Design', category: 'concepts', level: 'familiar', color: '#8B5CF6' },
      { name: 'HTTP Methods & Status Codes', category: 'concepts', level: 'proficient', color: '#22C55E' },
      { name: 'MVC & Layered Architecture', category: 'concepts', level: 'familiar', color: '#F59E0B' },
      { name: 'Debugging', category: 'concepts', level: 'familiar', color: '#EF4444' },
      { name: 'Responsive UI Development', category: 'concepts', level: 'familiar', color: '#EC4899' },
    ],
  },
  {
    id: 'learning',
    name: 'Currently Learning',
    nameTA: 'தற்போது கற்கிறேன்',
    icon: '📚',
    skills: [
      { name: 'Advanced Python', category: 'learning', level: 'learning', color: '#3776AB' },
      { name: 'FastAPI Advanced Patterns', category: 'learning', level: 'learning', color: '#009688' },
      { name: 'SQLAlchemy (Advanced)', category: 'learning', level: 'learning', color: '#D71F00' },
      { name: 'Backend Architecture', category: 'learning', level: 'learning', color: '#6366F1' },
      { name: 'TypeScript', category: 'learning', level: 'learning', color: '#3178C6' },
      { name: 'System Design Fundamentals', category: 'learning', level: 'learning', color: '#F97316' },
    ],
  },
]
