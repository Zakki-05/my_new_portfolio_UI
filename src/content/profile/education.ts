import type { Education } from '../../types'

export const education: Education[] = [
  {
    id: 'mca-srmist',
    degree: 'Master of Computer Applications',
    field: 'Computer Applications',
    institution: 'SRM Institute of Science and Technology (SRMIST)',
    institutionUrl: 'https://www.srmist.edu.in/',
    location: 'Online',
    startYear: 2026,
    endYear: 2028,
    current: true,
    status: 'pursuing',
    description:
      'Online MCA program focused on advanced computer science, backend architecture, distributed systems, and software engineering concepts.',
    highlights: [
      'Advanced software engineering principles',
      'Database management & system design',
      'Modern web & cloud application concepts',
      'Algorithms & problem-solving',
    ],
    subjects: ['Python', 'DBMS', 'Data Structures', 'Software Engineering', 'System Design', 'Web Technologies'],
  },
  {
    id: 'bca-islamiah',
    degree: 'Bachelor of Computer Applications',
    field: 'Computer Applications',
    institution: 'Islamiah College (Autonomous), Vaniyambadi',
    location: 'Vaniyambadi, Tamil Nadu',
    startYear: 2023,
    endYear: 2026,
    current: false,
    status: 'completed',
    description:
      'Completed BCA with a focus on programming fundamentals, web technologies, relational databases, and practical software development.',
    highlights: [
      'Core programming & OOP concepts',
      'Full-stack web application projects',
      'Relational database design & SQL',
      'Software development lifecycle',
    ],
    subjects: ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL', 'Computer Networks'],
  },
]
