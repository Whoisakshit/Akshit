export interface ExperienceItem {
  id: string
  org: string
  role: string
  period: string
  location: string
  bullets: string[]
  tech: string[]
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
  visualType: 'agentbastion' | 'auralis' | 'pentagi' | 'ctf' | 'campus' | 'displaceos' | 'proc' | 'route'
}

export interface SkillItem {
  name: string
  category: 'Languages' | 'Cybersecurity' | 'AI & Web' | 'Cloud & Tools'
  icon: string
  highlight?: boolean
  projectLink?: string
}

export const PROFILE = {
  name: 'Akshit Khurana',
  initials: 'AK',
  handle: 'Whoisakshit',
  title: 'Cybersecurity & AI Developer',
  shortRole: 'B.Tech CSE (Hons.) — Cyber Security',
  tagline: 'Building intelligent systems. Securing the digital world.',
  location: 'Bhimtal, Uttarakhand, India',
  website: 'https://akshit-khurana.vercel.app',
  timezone: 'Asia/Kolkata',
  availability: 'Open to internships',
  summary:
    'B.Tech CSE (Hons.) Cyber Security student (2028) building AI security tools and full-stack apps. AWS Cloud Practitioner & 4th-place national finalist at Grafest 2025 CTF.',
  education: {
    institution: 'Graphic Era Hill University',
    campus: 'Bhimtal, India',
    degree: 'B.Tech in Computer Science (Hons.) with Cyber Security',
    period: '08/2024 – 06/2028',
    cgpa: '8.0 / 10.00',
    coursework: [
      'Data Structures & Algorithms',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  bio: [
    "I'm a B.Tech CSE (Hons.) Cyber Security student at Graphic Era Hill University, Bhimtal, focused on the intersection of AI and practical security engineering.",
    'I enjoy building real-time anti-spoofing models, MCP firewalls, multi-agent CTF solvers, and clean full-stack systems.',
  ],
  specialtyChips: ['AI Security', 'Offensive Sec', 'Full-Stack', 'Cloud'],
  contact: {
    email: 'akshit1771@gmail.com',
    phone: '+91-8218293270',
    github: 'https://github.com/Whoisakshit',
    githubUser: 'Whoisakshit',
    linkedin: 'https://www.linkedin.com/in/akshit-khurana-ab052b326/',
  },
  quickStats: [
    { value: '4th', label: 'Grafest 2025 CTF', detail: 'National finalist' },
    { value: 'AWS', label: 'Cloud Practitioner', detail: 'Certified' },
    { value: '8.0', label: 'CGPA / 10.00', detail: 'GEHU Bhimtal' },
  ],
  certifications: [
    {
      title: 'Grafest 2025 CTF — 4th Place',
      issuer: 'Graphic Era (Deemed to be University), Dehradun',
      badge: 'May 2025',
      detail: 'Secured 4th place nationwide while leading a 2-member team.',
    },
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services (AWS)',
      badge: 'Certified',
      detail: 'Foundational cloud architecture, IAM, and AWS security services.',
    },
  ],
  interests: [
    'AI Security',
    'MCP / Agent Safety',
    'Offensive Security',
    'Cloud Security',
    'Deepfake Detection',
  ],
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'gehu-cyber-club',
    org: 'Graphic Era Hill University',
    role: 'Vice Head, Cyber Security Club',
    period: 'Present',
    location: 'Bhimtal, India',
    bullets: [
      'Co-lead club operations, technical sessions, and mentorship in network security, Linux hardening, and CTF problem-solving.',
      'Coordinate team preparation and strategy for collegiate and national-level CTF competitions.',
    ],
    tech: ['Network Security', 'Linux Hardening', 'CTFs'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agentbastion',
    number: '01',
    title: 'AgentBastion',
    tagline: 'AI Agent Firewall & MCP Security Proxy',
    category: 'AI & Security',
    status: 'Active Dev',
    period: '2026',
    featured: true,
    description:
      'Security proxy between LLM agents and MCP tool servers that blocks poisoned tools, rug-pulls, and prompt injection.',
    longDescription:
      'AgentBastion sits between tool-using LLM agents and their MCP (Model Context Protocol) servers. It defends against poisoned tool descriptions, mid-session rug-pull mutations, indirect prompt injection, and secret/PII exfiltration, with a SHA-256 hash-chained audit log and human-in-the-loop approval queue.',
    features: [
      'MCP security proxy wrapping stdio tool servers with Python MCP SDK',
      'Per-tool YAML policy engine (allow / deny / require_approval + rate limits)',
      'Poisoned tool description & mid-session schema rug-pull scanner',
      'Session taint tracker blocking secret/PII exfiltration & Base64 payloads',
      'SQLite human-in-the-loop approval queue + SHA-256 hash-chained audit log',
    ],
    highlight: 'Benchmarks indirect prompt injection defense inside an isolated Docker sandbox.',
    architecture: ['LLM Agent', 'MCP Proxy & Scanner', 'YAML Policy & Taint', 'Sandboxed Tools'],
    tech: ['Python', 'MCP', 'Docker', 'SQLite', 'YAML', 'Gemini'],
    github: 'https://github.com/Whoisakshit/AgentBastion',
    accent: 'emerald',
    visualType: 'agentbastion',
  },
  {
    id: 'auralis',
    number: '02',
    title: 'Auralis',
    tagline: 'Real-Time Voice Deepfake Detection',
    category: 'AI & Security',
    status: 'Open Source',
    period: '2025 – 2026',
    featured: true,
    description:
      'Dual-model anti-spoofing ensemble (XLS-R 300M + W2V2-AASIST) with a live UDP SIP proxy for call protection.',
    longDescription:
      'Engineered a real-time voice deepfake and impersonation detection platform combining a 60% XLS-R 300M deepfake classifier and 40% W2V2-AASIST ONNX ensemble with STFT Wiener denoising, 80 Hz high-pass filtering, and a 0–100 Speaker Trust Score. Includes an async UDP SIP Registrar/Proxy (:5060) for live MicroSIP–Linphone calls.',
    features: [
      'Dual-model ensemble: 60% XLS-R 300M + 40% W2V2-AASIST ONNX (0–100 Trust Score)',
      'Async UDP SIP Registrar/Proxy (:5060) with RFC 3261 CANCEL matching & NAT patching',
      'LAN-only IP guard and optional MD5 Digest Authentication',
      'EMA smoothing (α=0.45) with spoof alerts & chimes below 45% trust',
      'Live Hindi/English transcription (Google STT + offline Whisper) & SQLite history',
    ],
    highlight: 'Real-time live VoIP deepfake detection with STFT denoising and pulsing alerts.',
    architecture: ['SIP Call (:5060)', 'Wiener Denoise + Gate', 'XLS-R + AASIST ONNX', 'Trust Score & Alerts'],
    tech: ['Python', 'FastAPI', 'ONNX', 'SIP', 'SQLite', 'React'],
    github: 'https://github.com/Whoisakshit/Auralis',
    accent: 'purple',
    visualType: 'auralis',
  },
  {
    id: 'pentagi',
    number: '03',
    title: 'PentAGI-Gemini',
    tagline: 'Autonomous AI Pentesting via Gemini',
    category: 'Offensive Sec',
    status: 'Open Source',
    period: '2025 – 2026',
    featured: true,
    description:
      'Customized PentAGI fork powered by Google Gemini for lower-cost autonomous penetration testing in Docker.',
    longDescription:
      'A modified fork of PentAGI that swaps in Google Gemini as the core LLM provider, reducing API costs and simplifying deployment while keeping the autonomous multi-stage penetration testing workflow intact.',
    features: [
      'Google Gemini integration for autonomous security planning',
      'Significantly lower API cost for extended pentest workflows',
      'Docker-ready containerized execution environment',
      'Structured recon, vulnerability discovery, and reporting',
    ],
    highlight: 'Built for security researchers, students, and AI-assisted security testing.',
    architecture: ['Target Scope', 'Gemini Planner', 'Go Orchestrator', 'Docker Tools'],
    tech: ['Go', 'Docker', 'Gemini', 'Python', 'Kali'],
    github: 'https://github.com/Whoisakshit/PentAgi-Gemini',
    accent: 'cyan',
    visualType: 'pentagi',
  },
  {
    id: 'ctf-solver',
    number: '04',
    title: 'CTF Solver',
    tagline: 'Multi-Agent AI Framework for CTFs',
    category: 'Offensive Sec',
    status: 'Open Source',
    period: '2025',
    featured: true,
    description:
      'Orchestrates 3 LLM agents (Claude, Codex, Gemini) inside Docker sandboxes for safe CTF challenge solving.',
    longDescription:
      'Built an automated multi-agent AI framework for Capture The Flag competitions that coordinates Claude, Codex, and Gemini inside Docker-based sandboxed containers to safely isolate and run challenge analysis tooling.',
    features: [
      '3-agent orchestration: Claude, Codex, and Gemini',
      'Docker-based sandbox isolation for safe tool execution',
      'Automated challenge triage and artifact analysis',
    ],
    highlight: 'Multi-model collaboration paired with container sandboxing.',
    architecture: ['Challenge', 'Agent Router', 'Claude / Codex / Gemini', 'Docker Sandbox'],
    tech: ['Python', 'Docker', 'Claude', 'Codex', 'Gemini'],
    github: 'https://github.com/Whoisakshit/ctf-solver',
    accent: 'emerald',
    visualType: 'ctf',
  },
  {
    id: 'campusone',
    number: '05',
    title: 'CampusOne',
    tagline: 'Unified Campus Operations System',
    category: 'Full-Stack',
    status: 'Open Source',
    period: '2025',
    featured: true,
    description:
      'Full-stack React + Flask + MySQL platform uniting 9 normalized campus modules with strict FK integrity.',
    longDescription:
      'Engineered a centralized campus operations web app with a React frontend, Flask REST backend, and normalized MySQL schema covering 9 modules: students, faculty, timetables and rooms, attendance, exams, events, complaints, inventory and maintenance, and analytics.',
    features: [
      '9 normalized relational modules across institutional workflows',
      'Primary/foreign key constraints & multi-table SQL joins',
      'Role-based access control across students, faculty, and admins',
    ],
    highlight: 'Strict relational normalization across 9 tightly linked modules.',
    architecture: ['React UI', 'Flask REST API', 'RBAC Layer', 'MySQL (9 Modules)'],
    tech: ['React.js', 'Flask', 'MySQL', 'REST API'],
    github: 'https://github.com/Whoisakshit/CampusOne',
    accent: 'purple',
    visualType: 'campus',
  },
  {
    id: 'displaceos',
    number: '06',
    title: 'DisplaceOS',
    tagline: 'Disaster Relief Coordination Platform',
    category: 'Full-Stack',
    status: 'Open Source',
    period: '2026',
    featured: true,
    description:
      'Smart disaster relief coordination platform built in TypeScript (`Opus-5.5`) for rapid response workflows.',
    longDescription:
      'Smart Disaster Relief Coordination Platform repository (Opus-5.5) exploring structured, reliable TypeScript tooling for emergency relief logistics and coordination.',
    features: [
      'TypeScript-first coordination platform architecture',
      'Designed around disaster relief operations and response workflows',
      'Open-source repository with community fork activity',
    ],
    highlight: 'Latest full-stack coordination project on GitHub.',
    architecture: ['TypeScript App', 'Relief Workflows', 'Resource Mapping', 'Coordination UI'],
    tech: ['TypeScript', 'React', 'Node.js'],
    github: 'https://github.com/Whoisakshit/Opus-5.5',
    accent: 'cyan',
    visualType: 'displaceos',
  },
  {
    id: 'process-monitor',
    number: '07',
    title: 'Process-Monitor',
    tagline: 'Linux /proc System Monitor in C++',
    category: 'Systems & Algos',
    status: 'Open Source',
    period: '2025',
    featured: false,
    description:
      'Lightweight C++ utility inspecting live Linux processes directly from the virtual /proc filesystem.',
    longDescription:
      'Systems programming utility exploring Linux OS internals by parsing /proc entries directly in C++ to extract PID metadata, process states, and telemetry.',
    features: [
      'Direct parsing of the Linux /proc virtual filesystem',
      'Lightweight C++ terminal monitoring utility',
    ],
    highlight: 'Hands-on Linux kernel-to-userspace systems programming.',
    architecture: ['Kernel Tables', '/proc FS', 'C++ Parser', 'Monitor View'],
    tech: ['C++', 'Linux', '/proc FS'],
    github: 'https://github.com/Whoisakshit/Process-Monitor',
    accent: 'cyan',
    visualType: 'proc',
  },
  {
    id: 'route-optimizer',
    number: '08',
    title: 'Route Optimizer',
    tagline: 'Shortest-Path Graph Visualizer',
    category: 'Systems & Algos',
    status: 'Open Source',
    period: '2024',
    featured: false,
    description:
      'Interactive pathfinding app comparing Dijkstra, Bellman-Ford, and A* search on weighted graphs.',
    longDescription:
      'Combines graph algorithm fundamentals with a responsive browser UI for computing and visualizing efficient routes.',
    features: [
      "Compares Dijkstra's, Bellman-Ford, and A* Search",
      'Interactive, responsive route visualization UI',
    ],
    highlight: 'Classic graph theory brought to life in the browser.',
    architecture: ['Weighted Graph', 'Path Solver', 'Route Comparison', 'Canvas UI'],
    tech: ['JavaScript', 'C++', 'HTML/CSS', 'A*'],
    github: 'https://github.com/Whoisakshit/route-optimizer',
    accent: 'emerald',
    visualType: 'route',
  },
]

export const SKILL_CATEGORIES = [
  'All',
  'Languages',
  'Cybersecurity',
  'AI & Web',
  'Cloud & Tools',
] as const

export type SkillCategory = (typeof SKILL_CATEGORIES)[number]

export const SKILLS: SkillItem[] = [
  { name: 'Python', category: 'Languages', icon: 'PY', highlight: true, projectLink: 'agentbastion' },
  { name: 'C++', category: 'Languages', icon: 'C+', projectLink: 'process-monitor' },
  { name: 'JavaScript', category: 'Languages', icon: 'JS', projectLink: 'route-optimizer' },
  { name: 'SQL', category: 'Languages', icon: 'SQ', projectLink: 'campusone' },
  { name: 'Go', category: 'Languages', icon: 'GO', projectLink: 'pentagi' },

  { name: 'Penetration Testing', category: 'Cybersecurity', icon: 'PT', highlight: true, projectLink: 'pentagi' },
  { name: 'Network Security', category: 'Cybersecurity', icon: 'NS' },
  { name: 'Linux Hardening', category: 'Cybersecurity', icon: 'LH', projectLink: 'process-monitor' },
  { name: 'MCP Security', category: 'Cybersecurity', icon: 'MC', highlight: true, projectLink: 'agentbastion' },
  { name: 'CTF Challenges', category: 'Cybersecurity', icon: 'CF', highlight: true, projectLink: 'ctf-solver' },

  { name: 'React.js', category: 'AI & Web', icon: 'RX', projectLink: 'campusone' },
  { name: 'FastAPI', category: 'AI & Web', icon: 'FA', highlight: true, projectLink: 'auralis' },
  { name: 'Flask', category: 'AI & Web', icon: 'FL', projectLink: 'campusone' },
  { name: 'ONNX / Audio ML', category: 'AI & Web', icon: 'OX', highlight: true, projectLink: 'auralis' },
  { name: 'MySQL', category: 'AI & Web', icon: 'MY', projectLink: 'campusone' },
  { name: 'SQLite', category: 'AI & Web', icon: 'SL', projectLink: 'agentbastion' },
  { name: 'MongoDB', category: 'AI & Web', icon: 'MG' },

  { name: 'AWS (CCP)', category: 'Cloud & Tools', icon: 'AW', highlight: true },
  { name: 'Docker', category: 'Cloud & Tools', icon: 'DK', highlight: true, projectLink: 'ctf-solver' },
  { name: 'Linux / Kali', category: 'Cloud & Tools', icon: 'LX', projectLink: 'pentagi' },
  { name: 'Git & GitHub', category: 'Cloud & Tools', icon: 'GT' },
]
