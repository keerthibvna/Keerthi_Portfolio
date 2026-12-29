export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string[];
  image: string;
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  accent: 'emerald' | 'cyan' | 'blue';
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'AI & ML' | 'Web Development' | 'Database' | 'Tools';
  note: string;
  iconKey: string;
  floatPosition: { x: number; y: number };
  floatDelay: string;
  floatClass: string;
  accentColor: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Hackathon' | 'Programming' | 'AI Course';
  imagePath?: string; // Replace with your uploaded certificate image path when ready
  accent: 'emerald' | 'cyan' | 'blue';
  description: string;
}

export interface EventItem {
  id: string;
  title: string;
  type: string;
  summary: string;
  image?: string;
  accent: 'emerald' | 'cyan' | 'blue';
}

// Central configuration — edit links, images, and placeholders here.
export const PERSONAL_INFO = {
  name: 'Keerthi Bhavana',
  resumeName: 'Bhavana Keerthi',
  shortMark: 'KB',
  roleLine: 'AI & ML Student | Aspiring AI Engineer | Python Developer',
  heroLead:
    'Passionate about Artificial Intelligence, Machine Learning, Generative AI and building innovative solutions.',
  typingRoles: [
    'AI & ML Student',
    'Python Developer',
    'Generative AI Enthusiast',
    'Aspiring AI Engineer',
  ],
  location: 'Hyderabad, Telangana, India',
  college: 'CMR Institute of Technology',
  degree: 'B.Tech – Artificial Intelligence and Machine Learning (AIML)',
  batch: '2024 – 2028',
  email: 'keerthibvna@gmail.com',
  phone: '9032174719',
  // Replace profilePhoto path if you want to swap in another image later.
  profilePhoto: '/assets/aistudio/prof-pic_74983ed3.jpeg',
  // Replace resumePdf path when uploading a newer PDF version.
  resumePdf: '/assets/aistudio/Bhavana_Keerthi_Resume_Updated_dc6f4750.pdf',
  resumeFilename: 'Keerthi_Bhavana_Resume.pdf',
  aboutParagraph:
    'I am a passionate Artificial Intelligence and Machine Learning student at CMR Institute of Technology. I enjoy exploring emerging technologies, developing intelligent applications, solving real-world problems and continuously improving my programming and technical skills. I am enthusiastic about Generative AI, Agentic AI and building innovative technology solutions.',
  careerObjective:
    'Motivated Artificial Intelligence and Machine Learning student at CMR Institute of Technology with an interest in Python programming, machine learning, and software development. Eager to apply technical knowledge to practical problems, build useful solutions, and continuously strengthen programming and problem-solving skills.',
  socials: {
    github: 'https://github.com/keerthibvna',
    linkedin:
      'https://www.linkedin.com/in/bhavana-keerthi-8343943a0?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    leetcode: 'https://leetcode.com/u/Keerthi_45/',
  },
  coreFoundations: [
    'Data Structures & Algorithms',
    'Problem Solving',
    'OOP Concepts',
    'Data Analysis',
    'NLP (Basics)',
  ],
  softSkills: [
    'Communication',
    'Teamwork',
    'Problem Solving',
    'Time Management',
    'Adaptability',
    'Quick Learning',
  ],
  areasOfInterest: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Science',
    'Software Development',
    'Competitive Programming',
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    note: 'Core language for AI/ML, scripting, and problem solving',
    iconKey: 'python',
    floatPosition: { x: 14, y: 26 },
    floatDelay: '0s',
    floatClass: 'animate-float-slow',
    accentColor: '#22d3ee',
  },
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    note: 'Procedural fundamentals and memory-conscious logic',
    iconKey: 'c',
    floatPosition: { x: 46, y: 16 },
    floatDelay: '0.8s',
    floatClass: 'animate-float-medium',
    accentColor: '#3b82f6',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    note: 'Object-oriented programming fundamentals (Basics)',
    iconKey: 'java',
    floatPosition: { x: 32, y: 68 },
    floatDelay: '1.2s',
    floatClass: 'animate-float-drift',
    accentColor: '#10b981',
  },

  // AI & ML
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'AI & ML',
    note: 'Foundational reasoning systems and intelligent applications',
    iconKey: 'ai',
    floatPosition: { x: 64, y: 22 },
    floatDelay: '0.4s',
    floatClass: 'animate-float-slow',
    accentColor: '#10b981',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'AI & ML',
    note: 'Supervised concepts, data analysis, and model evaluation',
    iconKey: 'ml',
    floatPosition: { x: 82, y: 38 },
    floatDelay: '1.4s',
    floatClass: 'animate-float-medium',
    accentColor: '#22d3ee',
  },
  {
    id: 'genai',
    name: 'Generative AI',
    category: 'AI & ML',
    note: 'Prompt engineering and modern LLM application workflows',
    iconKey: 'genai',
    floatPosition: { x: 28, y: 34 },
    floatDelay: '0.6s',
    floatClass: 'animate-float-drift',
    accentColor: '#10b981',
  },
  {
    id: 'agentic',
    name: 'Agentic AI',
    category: 'AI & ML',
    note: 'Autonomous tool-using workflows and multi-step reasoning',
    iconKey: 'agentic',
    floatPosition: { x: 54, y: 48 },
    floatDelay: '1.8s',
    floatClass: 'animate-float-slow',
    accentColor: '#22d3ee',
  },

  // Web Development
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Development',
    note: 'Semantic document markup and accessible page structure',
    iconKey: 'html',
    floatPosition: { x: 11, y: 62 },
    floatDelay: '1.1s',
    floatClass: 'animate-float-medium',
    accentColor: '#3b82f6',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Development',
    note: 'Responsive layouts, Flexbox, Grid, and modern styling',
    iconKey: 'css',
    floatPosition: { x: 22, y: 82 },
    floatDelay: '0.5s',
    floatClass: 'animate-float-slow',
    accentColor: '#22d3ee',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Development',
    note: 'Interactive client-side logic and dynamic DOM handling',
    iconKey: 'javascript',
    floatPosition: { x: 44, y: 80 },
    floatDelay: '1.6s',
    floatClass: 'animate-float-drift',
    accentColor: '#10b981',
  },

  // Database
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    note: 'Relational schema concepts and structured SQL queries',
    iconKey: 'mysql',
    floatPosition: { x: 70, y: 74 },
    floatDelay: '0.9s',
    floatClass: 'animate-float-medium',
    accentColor: '#3b82f6',
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    note: 'Version control, branching, and collaborative tracking',
    iconKey: 'git',
    floatPosition: { x: 86, y: 68 },
    floatDelay: '0.3s',
    floatClass: 'animate-float-drift',
    accentColor: '#10b981',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    note: 'Repository hosting, project documentation, and code sharing',
    iconKey: 'github',
    floatPosition: { x: 74, y: 52 },
    floatDelay: '1.3s',
    floatClass: 'animate-float-slow',
    accentColor: '#edf4f1',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    note: 'Primary development environment and debugging workflow',
    iconKey: 'vscode',
    floatPosition: { x: 58, y: 84 },
    floatDelay: '1.0s',
    floatClass: 'animate-float-medium',
    accentColor: '#3b82f6',
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Tools',
    note: 'Cloud platform exploration through hands-on workshops',
    iconKey: 'aws',
    floatPosition: { x: 90, y: 20 },
    floatDelay: '0.7s',
    floatClass: 'animate-float-slow',
    accentColor: '#22d3ee',
  },
];

export const SKILL_CATEGORIES = [
  'All',
  'Programming',
  'AI & ML',
  'Web Development',
  'Database',
  'Tools',
] as const;

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'elderease',
    title: 'ElderEase',
    subtitle: 'Multilingual AI Assistance & Helper Network',
    description:
      'A multilingual AI assistance and helper network designed for senior citizens. The platform aims to provide accessible support, everyday assistance and connections to helpful services.',
    overview: [
      'Designed with accessible, language-friendly interaction tailored to senior citizens navigating everyday tasks.',
      'Connects elders with a trusted helper network for day-to-day support and essential assistance.',
      'Focuses on clean usability, clear communication, and reducing digital barriers for older adults.',
    ],
    image: '/src/assets/images/project_elderease_1798569762979.jpg',
    techStack: ['Python', 'Machine Learning', 'HTML', 'CSS', 'JavaScript', 'Database'],
    githubUrl: 'https://github.com/keerthibvna/ElderEase',
    accent: 'emerald',
  },
  {
    id: 'mandir-minds',
    title: 'Mandir Minds',
    subtitle: 'Crowd Management System',
    description:
      'A technology-based solution designed to support crowd monitoring and management in temples and public places, helping improve organization, density awareness and visitor safety.',
    overview: [
      'Built to monitor crowd density patterns and support safer, more orderly movement during high-footfall hours.',
      'Combines computer vision and data-driven concepts to help identify overcrowding risks earlier.',
      'Structured to assist organizers in maintaining smooth navigation and improving overall public safety.',
    ],
    image: '/src/assets/images/project_mandir_minds_1798569763675.jpg',
    techStack: ['Python', 'OpenCV', 'Machine Learning', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/keerthibvna/Mandir-Minds',
    accent: 'cyan',
  },
  {
    id: 'bhuraksha',
    title: 'BhuRaksha',
    subtitle: 'Land Governance & Management Platform',
    description:
      'A land governance research and information platform that brings together land-related datasets, government policies, publications, geospatial information and resources.',
    overview: [
      'Centralizes fragmented land records, policy documentation, and research publications in one structured workspace.',
      'Integrates geospatial context and organized datasets to support clearer land administration workflows.',
      'Aims to improve transparency, accessibility, and ease of reference for citizens and researchers.',
    ],
    image: '/src/assets/images/project_bhuraksha_1798569762059.jpg',
    techStack: ['Python', 'HTML', 'CSS', 'JavaScript', 'SQL / Database', 'Geospatial Data'],
    githubUrl: 'https://github.com/keerthibvna/bhuraksha',
    accent: 'blue',
  },
];

// Add certificate imagePath values (e.g. '/assets/certificates/sih.jpg') when ready.
export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'sih',
    title: 'Smart India Hackathon (SIH)',
    issuer: 'Smart India Hackathon · Certificate of Participation',
    category: 'Hackathon',
    accent: 'emerald',
    description:
      'Certificate recognizing participation in the Smart India Hackathon (SIH). Replace this preview card with your certificate image file inside src/data/portfolioData.ts.',
  },
  {
    id: 'demux',
    title: 'Demux 3.0 Certificate',
    issuer: 'Demux 3.0 · Hackathon Certificate',
    category: 'Hackathon',
    accent: 'cyan',
    description:
      'Certificate from Demux 3.0 hackathon participation. Add the issuing details and scanned certificate image inside src/data/portfolioData.ts when ready.',
  },
  {
    id: 'python-essentials',
    title: 'Python Essentials 1',
    issuer: 'Issuing Organization (Editable Placeholder)',
    category: 'Programming',
    accent: 'blue',
    description:
      'Course completion certificate covering foundational Python syntax, data types, control flow, and functions. Add your issuer name and certificate image file when ready.',
  },
  {
    id: 'generative-ai',
    title: 'Generative AI Course Completion Certificate',
    issuer: 'Issuing Organization (Editable Placeholder)',
    category: 'AI Course',
    accent: 'emerald',
    description:
      'Course completion certificate focused on Generative AI fundamentals and practical workflows. Replace with your scanned certificate image in src/data/portfolioData.ts.',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI Course Completion Certificate',
    issuer: 'Issuing Organization (Editable Placeholder)',
    category: 'AI Course',
    accent: 'cyan',
    description:
      'Course completion certificate exploring Agentic AI concepts and autonomous multi-step systems. Add your issuing organization and certificate image file when ready.',
  },
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'aws-workshop',
    title: 'AWS Technical Workshop',
    type: 'Technical Workshop Participation',
    summary:
      'Participated in a hands-on AWS Technical Workshop exploring core cloud concepts, services, and practical deployment fundamentals.',
    image: '/src/assets/images/event_aws_workshop_1798569763243.jpg',
    accent: 'emerald',
  },
  {
    id: 'hack4hyd',
    title: 'Hack4Hyd',
    type: 'Hackathon Participation',
    summary:
      'Participated in Hack4Hyd, collaborating with peers to brainstorm and build technology-driven solutions in a time-bound engineering environment.',
    image: '/src/assets/images/event_hackathon_lab_1798569764845.jpg',
    accent: 'cyan',
  },
  {
    id: 'sih-event',
    title: 'Smart India Hackathon (SIH)',
    type: 'National Hackathon Participation',
    summary:
      'Participated in the Smart India Hackathon (SIH), working on real-world problem statements through structured ideation and technical prototyping.',
    accent: 'blue',
  },
  {
    id: 'demux-event',
    title: 'Demux 3.0',
    type: 'Hackathon Participation',
    summary:
      'Participated in Demux 3.0, gaining collaborative development experience and practicing rapid problem solving.',
    accent: 'emerald',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Events' },
  { id: 'resume', label: 'Resume' },
] as const;
