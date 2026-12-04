
export type ProjectCategory =
  | 'Web Application'
  | 'Desktop Application'
  | 'Mobile Application'
  | 'Personal Website';

export interface ProjectCaseStudy {
  id: string;
  activityLabel: string;
  title: string;
  image: string;
  category: ProjectCategory;
  term: string;
  course: string;
  duration: string;
  outcomeHighlight: string;
  summary: string;
  objective: string;
  implementation: string;
  learnings: string[];
  deliverables: { label: string; value: string }[];
  stack: string[];
  artworkVariant: 'nocturne' | 'meridian' | 'kinetik' | 'solstice';
  liveUrl: string;
  repoUrl: string;
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  detail: string;
  highlight: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  credentialUrl: string;
}

export interface CapabilityGroup {
  number: string;
  title: string;
  description: string;
  items: string[];
}

export const CANDIDATE_PROFILE = {
  name: 'Raiza Visaya',
  title: 'BS Information Technology Student · Aspiring Software Engineer',
  location: 'Quezon City, Philippines',
  availability:
    'Third-Year BSIT Student · Open to Learning and Future Internship Opportunities',
  email: 'raizavisaya@gmail.com',
  github: 'https://github.com/raizavisaya-jpg',
  linkedin: 'https://www.linkedin.com/in/raiza-m-visaya-0a7a25382/',

  headline:
    'Building practical solutions through code, creativity, and continuous learning.',

  lead:
    "I'm a third-year Bachelor of Science in Information Technology student at New Era University with a growing interest in software engineering, full-stack development, databases, and cybersecurity. I enjoy building applications that solve practical problems while continuously exploring new technologies and improving my development skills.",

  snapshotMetrics: [
    { value: '04+', label: 'Application Projects' },
    { value: 'BSIT', label: 'Academic Program' },
    { value: 'Python + Flutter', label: 'Development Technologies' },
    { value: '2026', label: 'Year of Development' },
  ],
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'omnisuite',
    activityLabel: 'Finals Project',
    title: 'OmniSuite',
    image: '/assets/aistudio/assets/omnisuite.png',
    category: 'Desktop Application',
    term: '2026',
    course: 'Systems Integration and Architecture 2',
    duration: 'Completed',
    outcomeHighlight: 'Integrated Utility Platform',

    summary:
      'A Python-based desktop application that brings together multiple productivity utilities, including fake data generation, messaging, URL shortening, and account management in one interface.',

    objective:
      'Develop an integrated desktop application that demonstrates software architecture, database integration, authentication, and the implementation of multiple utility modules.',

    implementation:
      'Developed the application using CustomTkinter and Python, with SQLite database functionality and password security using PBKDF2-HMAC-SHA256. The authentication design also incorporates Google OAuth 2.0 and OpenID Connect. Additional modules include fake data generation, messaging, URL shortening, and a dashboard.',

    learnings: [
      'Practiced organizing a Python application into reusable modules and services.',
      'Explored secure password storage using hashing and salting.',
      'Learned about OAuth 2.0 and Google authentication integration.',
      'Worked with database operations and external API integrations.',
    ],

    deliverables: [
      { label: 'Application Type', value: 'Desktop Application' },
      { label: 'Programming Language', value: 'Python' },
      { label: 'Database', value: 'SQLite' },
      { label: 'Authentication', value: 'Local Login + Google OAuth' },
    ],

    stack: [
      'Python',
      'CustomTkinter',
      'SQLite',
      'Google OAuth 2.0',
      'Supabase',
      'Faker',
      'REST APIs',
    ],

    artworkVariant: 'nocturne',
    liveUrl: '#work',
    repoUrl: 'https://github.com/raizavisaya-jpg/OmniSuite',
  },

  {
    id: 'schedora',
    activityLabel: 'Finals Project',
    title: 'Schedora',
    image: '/assets/aistudio/assets/schedora.png',
    category: 'Web Application',
    term: '2026',
    course: 'Applications Development & Emerging Technologies',
    duration: 'Completed',
    outcomeHighlight: 'Scheduling Management System',

    summary:
      'A scheduling management web application designed to organize academic schedules, subjects, teachers, rooms, and class sections in one centralized platform.',

    objective:
      'Create a practical scheduling system that helps organize academic information, manage class schedules, and identify scheduling conflicts involving teachers, rooms, and sections.',

    implementation:
      'Designed around Flutter for web application development. The system includes management modules for subjects, teachers, rooms, and sections, together with schedule creation, conflict detection, search and filtering, reports, and printable schedules.',

    learnings: [
      'Practiced structuring a Flutter application and organizing reusable UI components.',
      'Explored CRUD operations and database integration requirements.',
      'Learned about scheduling logic and identifying conflicting records.',
      'Focused on building a consistent interface with a dark navy and light blue visual theme.',
    ],

    deliverables: [
      { label: 'Application Type', value: 'Web Application' },
      { label: 'Framework', value: 'Flutter' },
      { label: 'Core Function', value: 'Schedule Management' },
      { label: 'Key Feature', value: 'Conflict Detection' },
    ],

    stack: [
      'Flutter',
      'Dart',
      'Database Management',
      'CRUD Operations',
      'UI Design',
    ],

    artworkVariant: 'meridian',
    liveUrl: '#work',
    repoUrl: 'https://github.com/raizavisaya-jpg/schedora',
  },

  {
    id: 'brew-and-co',
    activityLabel: 'Laboratory Activity',
    title: 'Brew & Co.',
    image: '/assets/aistudio/assets/brew-and-co.png',
    category: 'Mobile Application',
    term: '2026',
    course: 'Applications Development & Emerging Technologies',
    duration: 'Completed',
    outcomeHighlight: 'Café Management Application',

    summary:
      'A café-themed application developed with Flutter, exploring product management, application state, local database operations, and document generation.',

    objective:
      'Build an application that demonstrates how a structured user interface can work with locally stored data and supporting application features.',

    implementation:
      'Developed using Flutter and Dart with Provider for state management and SQLite through sqflite for local data storage. The project also explores PDF generation, document printing, and sharing functionality.',

    learnings: [
      'Practiced Flutter widget composition and reusable interface development.',
      'Explored state management using Provider.',
      'Worked with SQLite for local data persistence.',
      'Explored PDF generation, printing, and file-sharing packages.',
    ],

    deliverables: [
      { label: 'Application Type', value: 'Flutter Application' },
      { label: 'Programming Language', value: 'Dart' },
      { label: 'Local Database', value: 'SQLite' },
      { label: 'Additional Features', value: 'PDF & Printing' },
    ],

    stack: [
      'Flutter',
      'Dart',
      'Provider',
      'SQLite',
      'sqflite',
      'PDF',
      'Printing',
    ],

    artworkVariant: 'kinetik',
    liveUrl: '#work',
    repoUrl: 'https://github.com/raizavisaya-jpg/brew-and-co',
  },

  {
    id: 'digital-portfolio',
    activityLabel: 'Personal Project',
    title: 'Personal Digital Portfolio',
    image: '/assets/aistudio/assets/portfolio.png',
    category: 'Personal Website',
    term: '2026',
    course: 'Information Assurance & Security 1',
    duration: 'Completed',
    outcomeHighlight: 'Personal Developer Portfolio',

    summary:
      'A personal portfolio website showcasing academic background, software development projects, technical interests, and professional growth.',

    objective:
      'Create a centralized online portfolio that presents development projects, technical skills, and educational achievements in a clear and professional format.',

    implementation:
      'Built using React and TypeScript with Tailwind CSS for styling. The interface includes project filtering, case study modals, resume viewing, and interactive contact elements.',

    learnings: [
      'Practiced component-based development using React.',
      'Explored TypeScript interfaces and strongly typed application data.',
      'Applied responsive layouts using Tailwind CSS.',
      'Improved understanding of reusable components and interactive UI elements.',
    ],

    deliverables: [
      { label: 'Project Type', value: 'Personal Website' },
      { label: 'Frontend', value: 'React + TypeScript' },
      { label: 'Styling', value: 'Tailwind CSS' },
      { label: 'Purpose', value: 'Professional Portfolio' },
    ],

    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Lucide React',
      'Vite',
    ],

    artworkVariant: 'solstice',
    liveUrl: '#work',
    repoUrl: '#work',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: '2024 — Present',
    title: 'Bachelor of Science in Information Technology',
    institution: 'New Era University',
    detail: 'Third-Year College Student',
    highlight:
      'Developing foundational and practical knowledge in programming, software development, database management, web technologies, and systems integration.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'SQL and Relational Databases 101',
    issuer: 'Cognitive Class',
    year: '2025',
    credentialUrl:
      'https://courses.cognitiveclass.ai/certificates/3b6ae97544b942ccb257b91a5168f67d',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    year: '2025',
    credentialUrl:
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=3017C1C62B32E5A2A1DA9FDD1AF195D02BBC9757D1ABEDA618950F220E8D4DE5',
  },
  {
    title: 'Oracle Data Platform 2025 Certified Foundations Associate',
    issuer: 'Oracle',
    year: '2025',
    credentialUrl:
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=35ACD0E996F9038AF9E5079D0E39E0E8D2B3460175901E2C10B0EA3860682291',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    year: '2025',
    credentialUrl:
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=3FEEDA5C7C1C58C448FCC222D78E124189B6D51692F1C4868F114922A4EA2755',
  },
  {
    title: 'NoSQL and DBaaS 101',
    issuer: 'Cognitive Class',
    year: '2026',
    credentialUrl:
      'https://courses.cognitiveclass.ai/certificates/c3342dddc9434b93b148ad1affd1007a',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    number: '01.',
    title: 'Programming & Development',
    description:
      'Building a foundation in programming through academic activities and application development projects.',
    items: [
      'Python Programming',
      'Dart & Flutter Development',
      'JavaScript & TypeScript Fundamentals',
      'React Component Development',
      'Object-Oriented Programming',
    ],
  },
  {
    number: '02.',
    title: 'Web & Database Technologies',
    description:
      'Exploring frontend development and database technologies through hands-on projects.',
    items: [
      'HTML5 & CSS3',
      'Tailwind CSS',
      'SQL & Relational Databases',
      'SQLite Database Integration',
      'CRUD Operations',
    ],
  },
  {
    number: '03.',
    title: 'Software Engineering & Tools',
    description:
      'Learning practical development workflows, application integration, and software fundamentals.',
    items: [
      'Git & GitHub',
      'REST API Integration',
      'Authentication Fundamentals',
      'Google OAuth 2.0',
      'UI Design & Responsive Layouts',
      'Cybersecurity Fundamentals',
    ],
  },
];
