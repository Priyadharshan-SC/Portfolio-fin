export interface TechEntry {
  id: string;
  name: string;
  role: string;
  context: string;
}

export interface SkillDrawer {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  accentNote: string;
  technologies: TechEntry[];
}

export const skillDrawers: SkillDrawer[] = [
  {
    id: 'languages',
    number: 'DRAWER // 01',
    title: 'Programming Languages',
    subtitle: 'Foundational syntax, systems control & analytical scripting',
    accentNote: 'C, C++, Java, Python, SQL',
    technologies: [
      {
        id: 'python',
        name: 'Python',
        role: 'Primary Language',
        context: 'Used across FastAPI backends, PyTorch vision training, YOLO inference, and data pipelines.',
      },
      {
        id: 'cpp',
        name: 'C++',
        role: 'Algorithms & Systems',
        context: 'Applied in data structures, competitive programming, and performance-sensitive logic.',
      },
      {
        id: 'c',
        name: 'C',
        role: 'Low-Level Foundations',
        context: 'Core understanding of pointers, memory management, and procedural systems design.',
      },
      {
        id: 'java',
        name: 'Java',
        role: 'Object-Oriented Engineering',
        context: 'Class architecture, concurrency fundamentals, and structured software design coursework.',
      },
      {
        id: 'sql',
        name: 'SQL',
        role: 'Relational Querying',
        context: 'Schema normalization, spatial joins, transactional integrity, and analytical queries.',
      },
    ],
  },
  {
    id: 'frontend',
    number: 'DRAWER // 02',
    title: 'Frontend Development',
    subtitle: 'Interactive interfaces, kinetic typography & modular UI',
    accentNote: 'React, JavaScript, Tailwind CSS',
    technologies: [
      {
        id: 'react',
        name: 'React',
        role: 'UI Component Architecture',
        context: 'Built multi-tenant dashboards for OptiInspect AI, TN HealthBridge, and this publication.',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        role: 'Browser & Async Runtime',
        context: 'Type-safe TypeScript & modern ES2023+ state orchestration, WebSockets, and DOM motion.',
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        role: 'Design Token Styling',
        context: 'Rapid editorial grid construction, custom CSS variable theming, and responsive layouts.',
      },
      {
        id: 'html-css',
        name: 'HTML5 / CSS3',
        role: 'Web Standards',
        context: 'Semantic landmarks, accessibility attributes, CSS transforms, and fluid typography.',
      },
    ],
  },
  {
    id: 'backend',
    number: 'DRAWER // 03',
    title: 'Backend Engineering',
    subtitle: 'Typed REST APIs, real-time sockets & middleware',
    accentNote: 'FastAPI, Python, Node/Express',
    technologies: [
      {
        id: 'fastapi',
        name: 'FastAPI',
        role: 'Async Python API Framework',
        context: 'Powers TN HealthBridge interoperability endpoints and TourEzy / RoadIntel API prototypes.',
      },
      {
        id: 'python-be',
        name: 'Python Services',
        role: 'Server & Pipeline Runtime',
        context: 'Asynchronous aiohttp endpoints, cryptographic signing, and ML inference task orchestration.',
      },
      {
        id: 'rest',
        name: 'REST & WebSockets',
        role: 'API Contracts',
        context: 'Structured OpenAPI endpoints paired with live telemetry streaming for inspection dashboards.',
      },
    ],
  },
  {
    id: 'databases',
    number: 'DRAWER // 04',
    title: 'Databases',
    subtitle: 'Relational persistence, geospatial indexing & caching',
    accentNote: 'PostgreSQL, MySQL, Redis, SQLite',
    technologies: [
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        role: 'Relational & PostGIS',
        context: 'Geospatial radius queries, danger-zone indexing, and ACID-compliant application storage.',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        role: 'Structured Tabular Store',
        context: 'Relational schema design, foreign-key constraints, and indexed lookup tables.',
      },
      {
        id: 'redis',
        name: 'Redis',
        role: 'In-Memory Cache & Pub/Sub',
        context: 'Low-latency caching and real-time event pub/sub patterns for alerting pipelines.',
      },
      {
        id: 'sqlite',
        name: 'SQLite',
        role: 'Embedded Persistence',
        context: 'Zero-configuration local SQL database used with SQLAlchemy in OptiInspect AI.',
      },
    ],
  },
  {
    id: 'tools',
    number: 'DRAWER // 05',
    title: 'Developer Tools',
    subtitle: 'Version control, containers & Linux workflows',
    accentNote: 'Git, GitHub, Linux, Docker',
    technologies: [
      {
        id: 'git',
        name: 'Git',
        role: 'Version Control',
        context: 'Branching strategies, clean atomic commits, and collaborative rebase/merge workflows.',
      },
      {
        id: 'github',
        name: 'GitHub',
        role: 'Collaboration & Repositories',
        context: 'Hosting 15 public repositories, documentation, issue tracking, and hackathon sprints.',
      },
      {
        id: 'linux',
        name: 'Linux',
        role: 'Operating Environment',
        context: 'CLI automation, shell scripting, service debugging, and container host environments.',
      },
      {
        id: 'docker',
        name: 'Docker',
        role: 'Containerization',
        context: 'Multi-service Docker Compose environments (e.g., PostGIS + FastAPI stacks).',
      },
      {
        id: 'vscode',
        name: 'VS Code',
        role: 'Primary Workspace',
        context: 'Configured for TypeScript diagnostics, Python virtual environments, and integrated Git.',
      },
    ],
  },
  {
    id: 'aiml',
    number: 'DRAWER // 06',
    title: 'AI & Machine Learning',
    subtitle: 'Object detection, predictive modeling & explainability',
    accentNote: 'YOLO, Computer Vision, ML/DL',
    technologies: [
      {
        id: 'yolo',
        name: 'YOLO (v8 / 11)',
        role: 'Real-Time Object Detection',
        context: 'Applied in OptiInspect AI (PCB defects), RoadIntel (potholes), and agricultural vision.',
      },
      {
        id: 'cv',
        name: 'Computer Vision',
        role: 'Visual Inspection Systems',
        context: 'Image preprocessing, OpenCV augmentation, bounding-box inference, and anomaly scoring.',
      },
      {
        id: 'ml',
        name: 'Machine Learning',
        role: 'Supervised Modeling',
        context: 'XGBoost, Scikit-learn, feature engineering, and SHAP model interpretability.',
      },
      {
        id: 'dl',
        name: 'Deep Learning',
        role: 'Neural Architectures',
        context: 'PyTorch training workflows, transfer learning, and evaluation pipelines.',
      },
    ],
  },
];

