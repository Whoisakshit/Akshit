export interface ExperienceItem {
  id: string
  tag: string
  org: string
  role: string
  period: string
  headline: string
  kind: 'leadership' | 'research' | 'ai' | 'systems'
  summary: string
  highlights: string[]
  tech: string[]
  link?: { label: string; url: string }
}

export interface ProjectItem {
  id: string
  number: string
  title: string
  tagline: string
  category: 'AI & Security' | 'Offensive Sec' | 'Full-Stack' | 'Systems & Algos'
  status: string
  period: string
  featured: boolean
  description: string
  longDescription: string
  features: string[]
  highlight: string
  architecture: string[]
  tech: string[]
  github?: string
  accent: 'purple' | 'cyan' | 'emerald'
  visualType: 'auralis' | 'pentagi' | 'ctf' | 'campus' | 'proc' | 'route'
}

export interface SkillItem {
  name: string
  category: 'Languages' | 'Cybersecurity' | 'AI & Backend' | 'Cloud & DevOps' | 'Tools'
  icon: string
  highlight?: boolean
  projectLink?: string
}

export const PROFILE = {
  name: 'Akshit Khurana',
  initials: 'AK',
  handle: 'Whoisakshit',
  title: 'Cybersecurity Engineer · AI & Security Developer',
  shortRole: 'B.Tech CSE (Hons.) — Cyber Security',
  tagline: 'Building intelligent systems. Breaking boundaries. Securing the digital world.',
  location: 'Bhimtal, Uttarakhand, India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to internships & collaborations',
  education: {
    institution: 'Graphic Era Hill University',
    campus: 'Bhimtal, India',
    degree: 'B.Tech in Computer Science (Hons.) — Cyber Security',
    period: '08/2024 – 06/2028',
    semester: '5th Semester',
    cgpa: '8.0 / 10.00',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  bio: [
    "I'm a Computer Science (Hons.) student specializing in Cyber Security at Graphic Era Hill University, Bhimtal, focused on building intelligent security tools and exploring the intersection of AI and offensive security.",
    "From engineering AI-powered voice deepfake detection and Dockerized multi-agent CTF solvers to hardening Linux workflows and shipping full-stack apps, I care about systems that are fast, observable, and resilient by design.",
  ],
  specialtyChips: [
    'Offensive Security',
    'AI & Deepfake Detection',
    'Multi-Agent Systems',
    'Full-Stack & Cloud',
  ],
  contact: {
    email: 'akshit1771@gmail.com',
    phone: '+91-8218293270',
    github: 'https://github.com/Whoisakshit',
    githubUser: 'Whoisakshit',
    linkedin: 'https://www.linkedin.com/in/akshit-khurana-ab052b326/',
  },
  quickStats: [
    { value: '4th', label: 'National CTF rank', detail: '2-member team' },
    { value: 'AWS', label: 'Cloud Practitioner', detail: 'Certified' },
    { value: '6+', label: 'Built systems', detail: 'AI, Sec & Full-Stack' },
    { value: '8.0', label: 'CGPA / 10.00', detail: 'GEHU Bhimtal' },
  ],
  certifications: [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services (AWS)',
      badge: 'Verified Cert',
      detail: 'Foundational cloud architecture, IAM, shared responsibility, billing, and AWS security services.',
    },
    {
      title: 'National-Level CTF Finalist — 4th Place',
      issuer: 'National Capture The Flag Competition',
      badge: 'Top 4 Nationwide',
      detail: 'Secured 4th place nationwide while leading a 2-member team across offensive & defensive challenges.',
    },
  ],
  interests: [
    'Cloud Security',
    'Offensive Security',
    'AI in Cybersecurity',
    'Security Automation',
    'Vulnerability Research',
    'Threat Detection',
  ],
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'gehu-cyber-club',
    tag: 'leadership',
    org: 'gehu/cyber-security-club',
    role: 'Vice Head, Cyber Security Club',
    period: 'Present',
    headline: 'Co-lead club operations, technical sessions, and national CTF preparation',
    kind: 'leadership',
    summary:
      'Leading hands-on cybersecurity sessions and peer mentorship at Graphic Era Hill University, Bhimtal, spanning network security, Linux hardening, and competitive Capture The Flag problem-solving.',
    highlights: [
      'Co-lead club operations, technical workshops, and peer mentorship across network security, Linux hardening, and CTF problem-solving.',
      'Coordinate team preparation, tooling setups, and competition strategy for collegiate and national-level CTF events.',
      'Guided a 2-member squad to a 4th-place nationwide finish at a national-level Capture The Flag competition.',
    ],
    tech: ['Linux Hardening', 'Network Security', 'CTFs', 'Mentorship'],
  },
  {
    id: 'offensive-automation',
    tag: 'offensive-sec',
    org: 'pentagi / ctf-solver',
    role: 'AI-Assisted Security & Offensive Lab Research',
    period: '2025 – Present',
    headline: 'Automating penetration testing and sandboxed multi-agent CTF workflows',
    kind: 'ai',
    summary:
      'Experimenting with autonomous security workflows by extending PentAGI and architecting CTF Solver — orchestrating multiple LLM agents inside isolated Docker containers with offensive security tooling.',
    highlights: [
      'Orchestrated 3 LLM agents (Claude, Codex, and Gemini) inside Dockerized sandboxes for safe automated challenge analysis.',
      'Customized PentAGI workflows integrating Go services, Kali Linux containers, Python tooling, and Gemini API analysis.',
      'Practiced web application penetration testing across OWASP Top 10 classes: XSS, SQL Injection, and CSRF.',
    ],
    tech: ['Go', 'Docker', 'Kali Linux', 'Gemini API', 'Burp Suite', 'Nmap'],
    link: { label: 'ctf-solver', url: 'https://github.com/Whoisakshit/ctf-solver' },
  },
  {
    id: 'deepfake-audio-ml',
    tag: 'ai-security',
    org: 'auralis',
    role: 'AI Voice-Cloning & Deepfake Detection Engineering',
    period: '2025 – Present',
    headline: 'Building real-vs-cloned voice detection with Wav2Vec2 and spectrogram analysis',
    kind: 'research',
    summary:
      'Developing Auralis to detect synthetic and cloned audio recordings using transformer-based speech representations, FastAPI inference endpoints, MongoDB logging, and spectrogram visual diagnostics.',
    highlights: [
      'Designed inference pipeline returning real vs AI-generated voice classification with confidence scores.',
      'Built live audio testing and visual spectrogram inspection workflows backed by FastAPI and MongoDB.',
      'Researching advanced anti-spoofing speech architectures including XLS-R and AASIST.',
    ],
    tech: ['Python', 'FastAPI', 'Wav2Vec2', 'MongoDB', 'Spectrograms'],
  },
  {
    id: 'fullstack-systems',
    tag: 'engineering',
    org: 'campusone / proc-mon',
    role: 'Full-Stack Applications & Linux Systems Programming',
    period: '2024 – Present',
    headline: 'Shipping normalized relational systems and low-level Linux /proc utilities',
    kind: 'systems',
    summary:
      'Combining core CS fundamentals with practical product engineering — from a 9-module RBAC campus operations platform to C++ Linux system monitors and graph-based pathfinders.',
    highlights: [
      'Engineered CampusOne with a React frontend, Flask REST API, and normalized 9-module MySQL relational schema.',
      'Built a Linux process monitoring utility in C++ parsing real-time telemetry directly from the /proc filesystem.',
      'Implemented and compared Dijkstra, Bellman-Ford, and A* search algorithms for interactive route optimization.',
    ],
    tech: ['React.js', 'Flask', 'MySQL', 'C++', 'Linux /proc', 'Algorithms'],
    link: { label: 'CampusOne', url: 'https://github.com/Whoisakshit/CampusOne' },
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'auralis',
    number: '01',
    title: 'Auralis',
    tagline: 'AI Voice Cloning & Deepfake Detection',
    category: 'AI & Security',
    status: 'Active R&D',
    period: '2025 – Present',
    featured: true,
    description:
      'Detects whether an audio clip is a genuine human voice or AI-generated clone with confidence scoring and spectrogram diagnostics.',
    longDescription:
      'Auralis tackles synthetic voice threats by combining transformer speech representations (Wav2Vec2) with FastAPI inference services and interactive spectrogram visualization. Built to test live recordings and explore next-generation audio anti-spoofing backbones like XLS-R and AASIST.',
    features: [
      'Real vs AI-generated voice binary classification',
      'Calibrated confidence score reporting per clip',
      'Interactive audio spectrogram visualization',
      'Live audio capture and testing workflow',
      'REST backend API with MongoDB persistence',
    ],
    highlight: 'Exploring advanced audio anti-spoofing architectures such as XLS-R and AASIST.',
    architecture: ['Audio Input / Live Mic', 'Pre-processing & Spectrogram', 'Wav2Vec2 Classifier', 'FastAPI + MongoDB API'],
    tech: ['Python', 'FastAPI', 'Wav2Vec2', 'MongoDB', 'JavaScript', 'Spectrogram'],
    accent: 'purple',
    visualType: 'auralis',
  },
  {
    id: 'pentagi',
    number: '02',
    title: 'PentAGI',
    tagline: 'Automated AI Penetration Testing',
    category: 'Offensive Sec',
    status: 'Customizing',
    period: '2025 – Present',
    featured: true,
    description:
      'Customizing an AI-powered penetration-testing platform that automates stages of web security assessment inside containers.',
    longDescription:
      'Working on customizing and improving PentAGI to streamline reconnaissance, vulnerability discovery, and structured reporting. Runs offensive security tools inside isolated Kali Linux and Docker containers orchestrated by AI-driven workflows using Gemini API.',
    features: [
      'Automated multi-stage penetration-testing workflows',
      'AI-assisted vulnerability analysis and prioritization',
      'Integration with containerized security tooling',
      'Structured vulnerability discovery and reporting',
      'Isolated Docker & Kali Linux execution environments',
    ],
    highlight: 'Exploring ways to make penetration testing more autonomous through AI-driven workflows.',
    architecture: ['Target Scope', 'AI Planner (Gemini API)', 'Go Orchestrator', 'Sandboxed Kali Container'],
    tech: ['Go', 'Docker', 'Kali Linux', 'Python', 'Gemini API'],
    accent: 'cyan',
    visualType: 'pentagi',
  },
  {
    id: 'ctf-solver',
    number: '03',
    title: 'CTF Solver',
    tagline: 'Multi-Agent AI Framework for CTFs',
    category: 'Offensive Sec',
    status: 'Open Source',
    period: '2025',
    featured: true,
    description:
      'Orchestrates 3 LLM agents (Claude, Codex, and Gemini) inside Docker sandboxes to safely analyze and solve CTF challenges.',
    longDescription:
      'Built an automated multi-agent AI framework for Capture The Flag competitions that coordinates Claude, Codex, and Gemini in parallel. Isolates agent execution and CLI CTF tools inside Docker-based sandboxed containers so automated challenge analysis runs safely and reproducibly.',
    features: [
      '3-agent orchestration combining Claude, Codex, and Gemini',
      'Docker-based sandbox isolation for safe tool execution',
      'Automated challenge triage and artifact inspection',
      'Modular integration with standard CTF utilities',
    ],
    highlight: 'Multi-model collaboration paired with hard container sandboxing.',
    architecture: ['Challenge Input', 'Multi-Agent Router', 'Claude / Codex / Gemini', 'Docker Tool Sandbox'],
    tech: ['Docker', 'Claude', 'Codex', 'Gemini', 'Python', 'Linux'],
    github: 'https://github.com/Whoisakshit/ctf-solver',
    accent: 'emerald',
    visualType: 'ctf',
  },
  {
    id: 'campusone',
    number: '04',
    title: 'CampusOne',
    tagline: 'Unified Campus Operations System',
    category: 'Full-Stack',
    status: 'Shipped',
    period: '2025',
    featured: true,
    description:
      'Full-stack campus platform across 9 normalized MySQL modules: students, faculty, timetables, attendance, exams, and analytics.',
    longDescription:
      'Engineered a centralized institutional management system with a React frontend, Flask REST API, and normalized MySQL relational schema. Enforces primary/foreign key integrity, multi-table SQL joins, and role-based access control across 9 operational modules.',
    features: [
      '9 integrated relational modules with strict normalization',
      'Student, faculty, attendance, timetable, and exam management',
      'Events, complaints, inventory, maintenance, and analytics',
      'Role-Based Access Control (RBAC) across user tiers',
      'Multi-table SQL joins preserving referential integrity',
    ],
    highlight: 'Architected 9 normalized modules with zero redundant institutional state.',
    architecture: ['React.js Frontend', 'Flask REST API', 'RBAC Middleware', 'Normalized MySQL (9 Modules)'],
    tech: ['React.js', 'Flask', 'MySQL', 'REST API', 'RBAC', 'SQL'],
    github: 'https://github.com/Whoisakshit/CampusOne',
    accent: 'purple',
    visualType: 'campus',
  },
  {
    id: 'process-monitor',
    number: '05',
    title: 'Process-Monitor',
    tagline: 'Linux /proc System Telemetry Utility',
    category: 'Systems & Algos',
    status: 'Built',
    period: '2024 – 2025',
    featured: false,
    description:
      'Low-level C++ utility that inspects running Linux processes directly through the virtual /proc filesystem.',
    longDescription:
      'A systems programming project exploring how Linux exposes kernel process tables in user space. Parses /proc entries directly in C++ to extract PID metadata, execution states, and real-time process telemetry without relying on heavy external wrappers.',
    features: [
      'Direct parsing of the Linux /proc virtual filesystem',
      'Structured extraction of live process metadata',
      'Lightweight C++ terminal monitoring workflow',
    ],
    highlight: 'Hands-on exploration of OS internals and Linux kernel-to-userspace interfaces.',
    architecture: ['Linux Kernel Tables', '/proc Virtual FS', 'C++ Parser Engine', 'Monitor Output'],
    tech: ['C++', 'Linux', '/proc FS', 'OS Internals'],
    accent: 'cyan',
    visualType: 'proc',
  },
  {
    id: 'route-optimizer',
    number: '06',
    title: 'Route Optimizer',
    tagline: 'Graph Pathfinding & Algorithm Visualizer',
    category: 'Systems & Algos',
    status: 'Open Source',
    period: '2024',
    featured: false,
    description:
      'Interactive route optimization tool implementing and comparing Dijkstra, Bellman-Ford, and A* search on weighted graphs.',
    longDescription:
      'Combines C++ algorithmic foundations with an interactive web UI to compute, visualize, and compare shortest-path routing strategies across networks using Dijkstra, Bellman-Ford, and A* Search.',
    features: [
      'Shortest-path computation across weighted graphs',
      "Side-by-side comparison of Dijkstra's, Bellman-Ford, and A*",
      'Responsive interactive visualization interface',
    ],
    highlight: 'Bridges classic graph theory with a clean, visual browser experience.',
    architecture: ['Graph & Edge Weights', 'Dijkstra / Bellman-Ford / A*', 'Optimal Path Solver', 'Interactive Canvas UI'],
    tech: ['C++', 'HTML5', 'CSS3', 'JavaScript', 'A*', 'Dijkstra'],
    github: 'https://github.com/Whoisakshit/route-optimizer',
    accent: 'emerald',
    visualType: 'route',
  },
]

export const SKILL_CATEGORIES = [
  'All',
  'Languages',
  'Cybersecurity',
  'AI & Backend',
  'Cloud & DevOps',
  'Tools',
] as const

export type SkillCategory = (typeof SKILL_CATEGORIES)[number]

export const SKILLS: SkillItem[] = [
  // Languages
  { name: 'Python', category: 'Languages', icon: 'PY', highlight: true, projectLink: 'auralis' },
  { name: 'C++', category: 'Languages', icon: 'C+', highlight: true, projectLink: 'process-monitor' },
  { name: 'JavaScript', category: 'Languages', icon: 'JS', projectLink: 'route-optimizer' },
  { name: 'Java', category: 'Languages', icon: 'JV' },
  { name: 'SQL', category: 'Languages', icon: 'SQ', projectLink: 'campusone' },
  { name: 'Go', category: 'Languages', icon: 'GO', projectLink: 'pentagi' },

  // Cybersecurity
  { name: 'Penetration Testing', category: 'Cybersecurity', icon: 'PT', highlight: true, projectLink: 'pentagi' },
  { name: 'Web App Security', category: 'Cybersecurity', icon: 'WA', highlight: true },
  { name: 'OWASP (XSS/SQLi/CSRF)', category: 'Cybersecurity', icon: 'OW' },
  { name: 'Network Security', category: 'Cybersecurity', icon: 'NS' },
  { name: 'Linux Hardening', category: 'Cybersecurity', icon: 'LH', projectLink: 'process-monitor' },
  { name: 'Vulnerability Assessment', category: 'Cybersecurity', icon: 'VA', projectLink: 'pentagi' },
  { name: 'CTF Challenges', category: 'Cybersecurity', icon: 'CF', highlight: true, projectLink: 'ctf-solver' },

  // AI & Backend
  { name: 'FastAPI', category: 'AI & Backend', icon: 'FA', projectLink: 'auralis' },
  { name: 'Wav2Vec2', category: 'AI & Backend', icon: 'W2', highlight: true, projectLink: 'auralis' },
  { name: 'Multi-Agent LLMs', category: 'AI & Backend', icon: 'AI', highlight: true, projectLink: 'ctf-solver' },
  { name: 'React.js', category: 'AI & Backend', icon: 'RX', projectLink: 'campusone' },
  { name: 'Flask', category: 'AI & Backend', icon: 'FL', projectLink: 'campusone' },
  { name: 'Node.js', category: 'AI & Backend', icon: 'ND' },
  { name: 'REST APIs', category: 'AI & Backend', icon: 'AP' },
  { name: 'MySQL', category: 'AI & Backend', icon: 'MY', projectLink: 'campusone' },
  { name: 'MongoDB', category: 'AI & Backend', icon: 'MG', projectLink: 'auralis' },

  // Cloud & DevOps
  { name: 'AWS (Cloud Practitioner)', category: 'Cloud & DevOps', icon: 'AW', highlight: true },
  { name: 'Docker', category: 'Cloud & DevOps', icon: 'DK', highlight: true, projectLink: 'ctf-solver' },
  { name: 'Linux', category: 'Cloud & DevOps', icon: 'LX', projectLink: 'process-monitor' },
  { name: 'Git & GitHub', category: 'Cloud & DevOps', icon: 'GT' },

  // Tools
  { name: 'Kali Linux', category: 'Tools', icon: 'KL', highlight: true, projectLink: 'pentagi' },
  { name: 'Burp Suite', category: 'Tools', icon: 'BP' },
  { name: 'Nmap', category: 'Tools', icon: 'NM' },
  { name: 'Wireshark', category: 'Tools', icon: 'WS' },
  { name: 'Gobuster', category: 'Tools', icon: 'GB' },
  { name: 'VMware', category: 'Tools', icon: 'VM' },
]
