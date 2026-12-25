export type Suit = '♠' | '♦' | '♣' | '♥';

export interface ProjectItem {
  id: string;
  slotId: string;
  rank: string;
  suit: Suit;
  suitTone: 'bone' | 'brass' | 'magenta';
  code: string;
  title: string;
  subtitle: string;
  role: string;
  year: string;
  category: string;
  summary: string;
  architecture: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  repoUrl: string;
  liveUrl?: string;
  artVariant:
    | 'photoelastic'
    | 'triangulation'
    | 'telemetry'
    | 'governance'
    | 'timetable'
    | 'apex'
    | 'vector';
}

export interface ExperienceItem {
  index: string;
  role: string;
  org: string;
  period: string;
  location: string;
  focus: string;
  highlights: string[];
}

export interface DispatchItem {
  index: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  tags: string[];
  styleTag: string;
  url: string;
}

export interface VerifiedProfileLink {
  id: string;
  rank: string;
  suit: Suit;
  tone: 'magenta' | 'brass' | 'bone';
  platform: string;
  handle: string;
  headlineStat: string;
  subStat: string;
  url: string;
}

export const PROFILE = {
  fullName: 'Bandi Sidhartha Reddy',
  shortName: 'SIDHARTHA',
  monogram: 'BSR',
  title: 'AI/ML Engineer · Computer Vision · Systems',
  location: 'Hyderabad, India',
  coordinates: '17.3850° N · 78.4867° E',
  institution: 'VNR Vignana Jyothi Institute of Engineering & Technology (VNR VJIET)',
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  period: '2025 – 2029',
  cgpa: '9.20 / 10.00',
  email: 'Bandisidharthareddy@gmail.com',
  github: 'https://github.com/bandisidharthareddy',
  githubHandle: 'bandisidharthareddy',
  linkedin: 'https://www.linkedin.com/in/bandisidharthareddy/',
  linkedinHandle: 'bandisidharthareddy',
  codechef: 'https://www.codechef.com/users/sidhartha_45',
  leetcode: 'https://leetcode.com/u/vNUHK5XvjB/',
  hackerrank: 'https://www.hackerrank.com/profile/bandisidharthar1',
  codechefRating: '1434',
  codechefMeta: '2★ · Div 3 · 197 Solved',
  codechefGlobalRank: '#36,104',
  researchInterests: [
    'Computer Vision',
    'Video & Crowd Motion Analytics',
    'Multimodal Document Intelligence',
    'Explainable AI',
    'Autonomous Robotics',
  ],
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Database Management Systems',
    'Computer Networks',
    'Object-Oriented Programming (Java)',
  ],
  manifesto:
    'I engineer software where computer vision, explainable inference, and tactile systems design meet on the bare metal. From modeling compressive crowd stress with digital photoelasticity to triangulating corporate financial disclosures and tuning competitive robotics firmware at VNR VJIET, every build is dealt with intent, calibrated to the millisecond, and shipped without dead weight.',
  disciplines: [
    'COMPUTER VISION',
    'EXPLAINABLE AI',
    'DIGITAL PHOTOELASTICITY',
    'THREE.JS & GLSL SHADERS',
    'EMBEDDED ROBOTICS',
    'DOCUMENT INTELLIGENCE',
    'SYSTEMS ENGINEERING',
    'FULL-STACK TYPESCRIPT',
  ],
};

export const SKILLS_MATRIX = [
  {
    code: '01',
    domain: 'AI, Computer Vision & Data',
    items: [
      'Python',
      'OpenCV',
      'NumPy',
      'Pydantic',
      'Optical Flow',
      'Gemini API',
      'Structured LLM Pipelines',
      'Explainable AI (XAI)',
    ],
  },
  {
    code: '02',
    domain: 'Languages & Algorithms',
    items: [
      'Python',
      'C++',
      'C',
      'TypeScript',
      'JavaScript',
      'Java (OOP)',
      'SQL',
      'CodeChef 1330 · Codeforces',
    ],
  },
  {
    code: '03',
    domain: 'Systems, Web & Databases',
    items: [
      'Linux / UNIX',
      'Git & GitHub',
      'Pytest',
      'Node.js',
      'Express.js',
      'Next.js',
      'React',
      'Three.js',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'SQLite',
    ],
  },
  {
    code: '04',
    domain: 'Hardware, Robotics & Visuals',
    items: [
      'Microcontroller Interfacing',
      'Sensor Circuits',
      'Motor Tuning',
      'Embedded Firmware Debugging',
      'Figma',
      'DaVinci Resolve',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'forcesight',
    slotId: 'project-forcesight',
    rank: 'A',
    suit: '♠',
    suitTone: 'magenta',
    code: 'ARC-01',
    title: 'ForceSight',
    subtitle: 'Proactive Crowd Stress & Digital Photoelasticity',
    role: 'Lead Engineer & Vision Researcher',
    year: '2026',
    category: 'Computer Vision · Physics Modeling',
    summary:
      'End-to-end vision-to-physics pipeline that detects and quantifies compressive crowd stress from video streams using digital photoelasticity modeling, asymmetric temporal smoothing, and real-time surge risk classification.',
    architecture: [
      'Multi-stage vision pipeline: OpticalFlowTracker → TurbulenceExtractor → SpatialDensityEstimator → PhotoelasticStressEngine.',
      'Asymmetric EMA temporal smoothing, block-grid hotspot localization, and a RiskStateMachine rendering real-time photoelastic fringe overlays.',
      'Synthetic crowd video generator paired with a headless BenchmarkRunner profiling per-stage latency (ms) and throughput (FPS).',
    ],
    stack: ['Python', 'OpenCV', 'NumPy', 'Pydantic', 'Pytest', 'TypeScript'],
    metrics: [
      { label: 'Engine', value: 'Photoelastic' },
      { label: 'Validation', value: 'Pydantic + Pytest' },
      { label: 'Telemetry', value: 'ms / FPS Profiler' },
    ],
    repoUrl: 'https://github.com/bandisidharthareddy/ForceSight',
    liveUrl: 'https://force-sight-eight.vercel.app',
    artVariant: 'photoelastic',
  },
  {
    id: 'intellicredit',
    slotId: 'project-intellicredit',
    rank: 'K',
    suit: '♦',
    suitTone: 'brass',
    code: 'ARC-02',
    title: 'Intelli-Credit',
    subtitle: 'Explainable AI Credit Appraisal Engine',
    role: 'Full-Stack AI Architect',
    year: '2026',
    category: 'Multimodal LLM · FinTech XAI',
    summary:
      'Multi-stream corporate underwriting system that ingests unstructured financial disclosures, triangulates GST filings against bank statements and ITR returns, and produces structured Credit Appraisal Memos (CAM) with explainable risk reason codes.',
    architecture: [
      'Triangulation Engine cross-verifies GSTR-3B, bank statements, and ITR revenue to flag >20% variance and audit qualifications.',
      'Strict JSON schema enforcement via @google/genai delivering traffic-light underwriting states (GREEN / AMBER / RED) with confidence scores.',
      'Express API proxy with exponential-backoff retries and automatic fallback across Gemini flash/pro models.',
    ],
    stack: ['TypeScript', 'React 19', 'Node.js', 'Express', 'SQLite', 'Gemini API'],
    metrics: [
      { label: 'Triangulation', value: 'GST · Bank · ITR' },
      { label: 'Output', value: 'XAI Reason Codes' },
      { label: 'Resilience', value: 'Auto Fallback' },
    ],
    repoUrl: 'https://github.com/bandisidharthareddy/INTELLI-CREDIT-CAMS-TOOL-',
    artVariant: 'triangulation',
  },
  {
    id: 'airbots',
    slotId: 'project-airbots',
    rank: 'Q',
    suit: '♣',
    suitTone: 'bone',
    code: 'ARC-03',
    title: 'AIRBOTS Platform',
    subtitle: 'Competitive Robotics Fleet & Telemetry Showcase',
    role: 'Frontend Lead & Division Member',
    year: '2026',
    category: 'WebGL · Robotics Platform',
    summary:
      'Official web platform for AIRBOTS — VNR VJIET’s competitive robotics division. Catalogs hardware fleet telemetry across UAVs, line-followers, and all-terrain prototypes alongside 27 competition and research records.',
    architecture: [
      'Interactive Three.js / WebGL hardware viewports paired with choreographed GSAP scroll timelines.',
      'Catalog architecture indexing UAVs, autonomous ground builds, and 27 division competition records.',
      'Asset optimization pipeline tuned to hit sub-1.2s load times across desktop and mobile devices.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Three.js', 'Tailwind CSS', 'GSAP'],
    metrics: [
      { label: 'Load Time', value: '< 1.2s' },
      { label: 'Records', value: '27 Builds' },
      { label: 'Division', value: 'AIRBOTS' },
    ],
    repoUrl: 'https://github.com/bandisidharthareddy/Airbots-Website',
    liveUrl: 'https://airbots-website.vercel.app',
    artVariant: 'telemetry',
  },
  {
    id: 'campus-portal',
    slotId: 'project-campus-portal',
    rank: 'J',
    suit: '♥',
    suitTone: 'magenta',
    code: 'ARC-04',
    title: 'Campus Portal',
    subtitle: 'Role-Based Governance & Grievance System',
    role: 'Full-Stack Engineer',
    year: '2026',
    category: 'Full-Stack · Auth Systems',
    summary:
      'Unified campus governance and student service request portal streamlining grievance resolution and resource tracking across students, faculty, and administrators with strict role-based JWT authentication.',
    architecture: [
      'Decoupled Next.js frontend and Express/MongoDB backend with modular REST endpoints and ticket escalation schemas.',
      'Role-scoped JWT authentication enforcing least-privilege views across Student, Faculty, and Admin dashboards.',
      'Seeded service catalog and real-time status tracking workflows designed for multi-tier campus escalation.',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    metrics: [
      { label: 'Auth', value: 'RBAC + JWT' },
      { label: 'Roles', value: '3 Tiers' },
      { label: 'Database', value: 'MongoDB' },
    ],
    repoUrl: 'https://github.com/bandisidharthareddy/centralized-campus-portal',
    artVariant: 'governance',
  },
  {
    id: 'attendwise',
    slotId: 'project-attendwise',
    rank: '10',
    suit: '♠',
    suitTone: 'brass',
    code: 'ARC-05',
    title: 'AttendWise',
    subtitle: 'Privacy-First Timetable Risk Extension',
    role: 'Sole Creator',
    year: '2026',
    category: 'Browser Extension · Local-First',
    summary:
      'Zero-server Chrome extension crafted for VNR VJIET students to parse academic portal attendance locally, compute safe absence margins, and simulate future attendance scenarios without transmitting any data off-device.',
    architecture: [
      'DOM timetable parser runs strictly inside the browser extension sandbox with zero remote API calls.',
      'Interactive what-if simulator projecting safe bunk limits and recovery classes per subject.',
      'Lightweight Manifest WebExtensions footprint with instant local state hydration.',
    ],
    stack: ['JavaScript', 'WebExtensions API', 'HTML5', 'CSS3'],
    metrics: [
      { label: 'Telemetry', value: 'Zero Servers' },
      { label: 'Target', value: 'VNR VJIET' },
      { label: 'Privacy', value: '100% Local' },
    ],
    repoUrl: 'https://github.com/bandisidharthareddy/Attend-Wise-VNRVJIET-',
    artVariant: 'timetable',
  },
  {
    id: 'f1-portfolio',
    slotId: 'project-f1-portfolio',
    rank: '9',
    suit: '♦',
    suitTone: 'bone',
    code: 'ARC-06',
    title: 'Telemetry HUD',
    subtitle: 'F1 Cockpit Engineering Portfolio (V1)',
    role: 'Designer & Developer',
    year: '2026',
    category: 'Interactive UI · Heritage Build',
    summary:
      'First-edition personal engineering portfolio themed as an interactive Formula 1 cockpit and telemetry HUD — documenting C systems optimization studies and ISRO technical literature surveys.',
    architecture: [
      'Pure HTML/CSS/JS cockpit telemetry layout inspired by pit-wall instrumentation and high-contrast gauges.',
      'Dedicated technical dossiers covering low-level C optimization and aerospace survey notes.',
      'Zero-dependency static architecture built for instant paint and crisp typographic hierarchy.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    metrics: [
      { label: 'Theme', value: 'F1 Cockpit' },
      { label: 'Focus', value: 'C · ISRO' },
      { label: 'Bundle', value: 'Vanilla Zero' },
    ],
    repoUrl: 'https://github.com/bandisidharthareddy/PORTFOLIO-WEBSITE',
    artVariant: 'apex',
  },
  {
    id: 'support-desk',
    slotId: 'project-support-desk',
    rank: '8',
    suit: '♣',
    suitTone: 'brass',
    code: 'ARC-07',
    title: 'Support Desk RAG',
    subtitle: 'Retrieval-Backed Subscription Support System',
    role: 'Full-Stack Developer',
    year: '2026',
    category: 'RAG · Vector Search · Security',
    summary:
      'Reproducible full-stack support desk combining RBAC ticket scoping, CSRF-protected sessions, MongoDB Atlas Vector Search, and grounded Ollama/LangChain retrieval with source citations.',
    architecture: [
      '768-dim cosine similarity index (help_vector_index) on Atlas Vector Search with deterministic text-retrieval fallback.',
      'Server-side session scoping derives organization ID exclusively from auth context — customer-supplied IDs are ignored.',
      'Verified-email auth flow, HTTP-only cookies, CSRF tokens, login rate limiting, and explicit tool execution state reporting.',
    ],
    stack: ['React', 'Vite', 'Node.js', 'MongoDB Atlas', 'LangChain', 'Ollama', 'Zod'],
    metrics: [
      { label: 'Retrieval', value: '768-dim RAG' },
      { label: 'Security', value: 'CSRF + RBAC' },
      { label: 'Roles', value: '4 Scoped' },
    ],
    repoUrl: 'https://github.com/bandisidharthareddy/SUBSCRIPTION-PRODUCT-SUPPORT-DESK',
    artVariant: 'vector',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    role: 'Technical Member',
    org: 'AIRBOTS Robotics Division',
    period: '2025 — PRESENT',
    location: 'VNR VJIET · Hyderabad',
    focus: 'Embedded Systems, Autonomous Hardware & Competitive Robotics',
    highlights: [
      'Directed technical project sprints and hands-on workshops on microcontroller interfacing, sensor circuits, and motor tuning.',
      'Mentored 40+ junior members in embedded prototyping and firmware debugging across UAV and ground-robot builds.',
      'Co-organized competitive robotics tracks, designing multi-terrain challenge circuits and technical rule frameworks.',
    ],
  },
  {
    index: '02',
    role: 'Core Organizing Member',
    org: 'Space Technology Club',
    period: '2025 — PRESENT',
    location: 'VNR VJIET · Hyderabad',
    focus: 'Astronomy Outreach & Technical Media Production',
    highlights: [
      'Coordinated university-level astronomy outreach exhibitions, hands-on workshops, and night observation camps.',
      'Led digital visual production and technical editorial storytelling using Figma and DaVinci Resolve.',
    ],
  },
  {
    index: '03',
    role: 'B.Tech Undergraduate — CSE (AI & ML)',
    org: 'VNR VJIET',
    period: '2025 — 2029',
    location: 'Hyderabad, India',
    focus: 'CGPA 9.20 / 10.00 · Algorithms, Systems & Applied AI',
    highlights: [
      'Core coursework across Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, and Java OOP.',
      'CodeChef 2★ (Div 3) peak & current rating 1434 across 18 rated contests with 197 problems solved (Global Rank #36,104).',
      'Active problem solving across LeetCode (17 solved: 15 Easy, 2 Medium) and HackerRank (Python 3★ · C 1★).',
    ],
  },
];

export const VERIFIED_PROFILES: VerifiedProfileLink[] = [
  {
    id: 'vp-github',
    rank: 'A',
    suit: '♠',
    tone: 'magenta',
    platform: 'GitHub',
    handle: '@bandisidharthareddy',
    headlineStat: '7 Repositories',
    subStat: 'CV · Explainable AI · RAG',
    url: 'https://github.com/bandisidharthareddy',
  },
  {
    id: 'vp-codechef',
    rank: 'K',
    suit: '♦',
    tone: 'brass',
    platform: 'CodeChef',
    handle: '@sidhartha_45',
    headlineStat: '1434 · 2★ (Div 3)',
    subStat: '197 Solved · 18 Contests',
    url: 'https://www.codechef.com/users/sidhartha_45',
  },
  {
    id: 'vp-leetcode',
    rank: 'Q',
    suit: '♣',
    tone: 'bone',
    platform: 'LeetCode',
    handle: '@vNUHK5XvjB',
    headlineStat: '17 Accepted',
    subStat: '15 Easy · 2 Medium',
    url: 'https://leetcode.com/u/vNUHK5XvjB/',
  },
  {
    id: 'vp-hackerrank',
    rank: 'J',
    suit: '♥',
    tone: 'magenta',
    platform: 'HackerRank',
    handle: '@bandisidharthar1',
    headlineStat: 'Python 3★ · C 1★',
    subStat: 'Problem Solving & Algorithms',
    url: 'https://www.hackerrank.com/profile/bandisidharthar1',
  },
  {
    id: 'vp-linkedin',
    rank: '10',
    suit: '♠',
    tone: 'brass',
    platform: 'LinkedIn',
    handle: 'in/bandisidharthareddy',
    headlineStat: 'VNR VJIET · AI & ML',
    subStat: 'AIRBOTS & Space Tech Club',
    url: 'https://www.linkedin.com/in/bandisidharthareddy/',
  },
];

export const DISPATCHES: DispatchItem[] = [
  {
    index: 'D-01',
    date: '14 DEC 2026',
    category: 'AI / ML SYSTEMS INSIGHT',
    title: 'Why LLM Inference Is Memory-Bound, Not Compute-Bound (H100 Roofline)',
    excerpt:
      'Breakdown of H100 HBM3 bandwidth saturation versus Tensor Core FLOPs during autoregressive decoding—explaining arithmetic intensity, KV-cache bottlenecks, and continuous batching.',
    tags: ['H100 Roofline', 'KV-Cache', 'Systems'],
    styleTag: 'LinkedIn Dispatch',
    url: 'https://www.linkedin.com/in/bandisidharthareddy/',
  },
  {
    index: 'D-02',
    date: '09 DEC 2026',
    category: 'COMPUTING HISTORY & ESSAY',
    title: "Grace Hopper's Birthday: From Compilers to Intent",
    excerpt:
      'Reflection on Admiral Grace Hopper building A-0 and COBOL—how shifting abstractions from machine opcodes to human intent set the foundation for modern developer tooling.',
    tags: ['Compilers', 'Computing History', 'Editorial'],
    styleTag: 'LinkedIn Essay',
    url: 'https://www.linkedin.com/in/bandisidharthareddy/',
  },
];
