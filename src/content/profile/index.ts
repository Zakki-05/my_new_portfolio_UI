import type { Profile, Achievement } from '../../types'

export const profile: Profile = {
  name: 'Zakki',
  fullName: 'Mohammad Zakki Adnaan P',
  title: 'Python Backend Developer | Full Stack Developer',
  tagline: 'Building practical solutions with code, curiosity, and continuous learning.',
  email: 'zakkiadnan05@gmail.com',
  // phone is configurable — set VITE_SHOW_PHONE=true to display
  location: 'Pernambut, Vellore District, Tamil Nadu, India',
  about: [
    "I'm a BCA graduate and Python Backend Developer passionate about building web applications, REST APIs, and software solutions that solve real-world problems.",
    "I have hands-on experience in frontend and backend development, working with Python, FastAPI, Django, React.js, JavaScript, and databases.",
    "Currently working as a Backend Developer (Python) at Colan Infotech Pvt. Ltd. and pursuing my Online Master of Computer Applications (MCA) at SRM Institute of Science and Technology (SRMIST).",
    "I'm continuously improving my backend development skills, exploring new technologies, and building practical projects to grow as a software engineer.",
  ],
  currentRole: 'Backend Developer (Python)',
  currentCompany: 'Colan Infotech Pvt. Ltd.',
  github: 'https://github.com/Zakki-05',
  linkedin: 'https://www.linkedin.com/in/mohammed-zakki-adnan-p/',
  portfolioUrl: 'https://dev-zakki.vercel.app/',
  availability: {
    openToWork: true,
    openToFreelance: true,
    status: 'Open to opportunities',
  },
}

export const achievements: Achievement[] = [
  {
    id: 'bca-completion',
    title: 'Bachelor of Computer Applications',
    description: 'Completed BCA degree at Islamiah College (Autonomous), Vaniyambadi',
    icon: '🎓',
    verified: true,
  },
  {
    id: 'mca-enrollment',
    title: 'Enrolled in Online MCA',
    description: 'Joined SRM Institute of Science and Technology for Online MCA program (2026–2028)',
    icon: '📚',
    verified: true,
  },
  {
    id: 'professional-career',
    title: 'Started Professional Career',
    description: 'Joined Colan Infotech Pvt. Ltd. as a Python Backend Developer',
    icon: '💼',
    verified: true,
  },
  {
    id: 'projects-deployed',
    title: 'Deployed Personal Projects',
    description: 'Built and deployed multiple web applications to Vercel, Netlify, and Render',
    icon: '🚀',
    verified: true,
  },
  {
    id: 'community-software',
    title: 'Community-Focused Software',
    description: 'Developed platforms to serve the local Pernambut community',
    icon: '🏘️',
    verified: true,
  },
  {
    id: 'fullstack-apps',
    title: 'Full-Stack Applications',
    description: 'Created full-stack applications with React frontend and Python backend',
    icon: '⚡',
    verified: true,
  },
  {
    id: 'github-profile',
    title: 'Active GitHub Profile',
    description: 'Maintained an active GitHub profile with open-source development projects',
    icon: '🐙',
    verified: true,
  },
]
