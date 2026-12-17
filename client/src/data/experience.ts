export interface BookChapter {
  id: string;
  chapterNumber: string;
  spineTitle: string;
  category: string;
  period: string;
  coverTint: string;
  headline: string;
  organization: string;
  narrative: string;
  keyTakeaways: string[];
  tags: string[];
  verificationStatus: 'Verified' | 'Editable Placeholder';
}

export const journeyChapters: BookChapter[] = [
  {
    id: 'academic-foundation',
    chapterNumber: 'CH. 01',
    spineTitle: 'Academic Journey',
    category: 'Education & Core CS',
    period: '2024 – 2028',
    coverTint: '#1D4D3E',
    headline: 'B.E. Computer Science & Engineering (AI & ML)',
    organization: 'KPR Institute of Engineering and Technology, Coimbatore',
    narrative:
      'Building a strong theoretical and practical foundation in data structures, algorithms, operating systems, database management, and machine learning while translating coursework directly into engineering prototypes.',
    keyTakeaways: [
      'Focus on Python, C/C++, Java, SQL, and software system architecture',
      'Bridging academic ML theory with production-style web and API design',
    ],
    tags: ['CSE (AI & ML)', 'Algorithms', 'Systems'],
    verificationStatus: 'Verified',
  },
  {
    id: 'hackathons',
    chapterNumber: 'CH. 02',
    spineTitle: 'Hackathons',
    category: 'Rapid Engineering Sprints',
    period: '2026',
    coverTint: '#D94E28',
    headline: '24-Hour Prototyping & Buildathons',
    organization: 'CODIENYCH 1.0 (ESEC) & Razorpay AI Buildathon 2026',
    narrative:
      'Thriving under compressed 24-hour engineering constraints—shipping OptiInspect AI with Team Innoventures at CODIENYCH 1.0 and designing RecoverAI, a multi-agent revenue recovery prototype, for Razorpay AI Buildathon 2026.',
    keyTakeaways: [
      'Team Innoventures — OptiInspect AI industrial vision MVP (Oct 2026)',
      'RecoverAI — ML strategy + deterministic policy gate prototype (Sep 2026)',
    ],
    tags: ['CODIENYCH 1.0', 'Team Innoventures', 'Buildathon'],
    verificationStatus: 'Verified',
  },
  {
    id: 'research',
    chapterNumber: 'CH. 03',
    spineTitle: 'Research',
    category: 'Scholarly Contribution',
    period: '2025',
    coverTint: '#2E3A40',
    headline: 'Published Book Chapter — Oncology Machine Learning',
    organization: 'CRC Press • Taylor & Francis Group',
    narrative:
      'Co-authored a peer-reviewed book chapter examining how supervised XGBoost classification on patient diagnostic metrics can support early cancer detection workflows and clinical decision support.',
    keyTakeaways: [
      'Published in Engineering Science and Technology: Innovations for the Future (2025)',
      'Paired empirical notebook experiments with SHAP feature interpretability',
    ],
    tags: ['CRC Press', 'XGBoost', 'Research'],
    verificationStatus: 'Verified',
  },
  {
    id: 'internship',
    chapterNumber: 'CH. 04',
    spineTitle: 'Internship',
    category: 'Industry Exposure',
    period: 'Feb – Apr 2026',
    coverTint: '#5B4636',
    headline: 'Angular Full Stack Intern',
    organization: 'Infosys Springboard',
    narrative:
      'Worked within a 6-member Agile team to ship reusable frontend UI components, debug and integrate REST APIs, and structure MongoDB schemas for enterprise workflows.',
    keyTakeaways: [
      'Shipped reusable responsive components (forms, tables, dashboards)',
      'Tested and verified REST API integration across frontend and backend',
    ],
    tags: ['Full-Stack', 'REST APIs', 'MongoDB', 'Agile'],
    verificationStatus: 'Verified',
  },
  {
    id: 'client-projects',
    chapterNumber: 'CH. 05',
    spineTitle: 'Client Work',
    category: 'Applied Delivery',
    period: 'Project Archive',
    coverTint: '#191B1E',
    headline: 'Client & Freelance Engineering',
    organization: 'Independent Delivery Practice',
    narrative:
      'Dedicated chapter slot reserved for verified freelance or industry client software deliveries, documenting real architectural constraints, deployment steps, and stakeholder handoffs.',
    keyTakeaways: [
      'Customizable record: Add client problem scope & production requirements',
      'Customizable record: Document delivered architecture & maintenance handoff',
    ],
    tags: ['Web Systems', 'Full-Stack'],
    verificationStatus: 'Editable Placeholder',
  },
  {
    id: 'community',
    chapterNumber: 'CH. 06',
    spineTitle: 'Community',
    category: 'Volunteering & Peer Prep',
    period: 'Campus Track',
    coverTint: '#4A5240',
    headline: 'Student Coordination & Mentorship',
    organization: 'Campus Tech & Placement Initiatives',
    narrative:
      'Record capturing technical volunteering, peer Git/Python debugging workshops, and student placement coordination activities.',
    keyTakeaways: [
      'Peer technical preparation, code reviews & DSA study sessions',
      'Campus hackathon mentoring and developer community coordination',
    ],
    tags: ['Volunteering', 'Mentorship'],
    verificationStatus: 'Editable Placeholder',
  },
  {
    id: 'learning-milestones',
    chapterNumber: 'CH. 07',
    spineTitle: 'Milestones',
    category: 'Continuous Learning',
    period: 'Ongoing',
    coverTint: '#171715',
    headline: 'Technical Learning & Systems Depth',
    organization: 'Self-Directed Engineering Track',
    narrative:
      'Continuously deepening understanding of distributed systems, spatial databases (PostGIS), Dockerized deployments, automated test suites (Pytest), and edge computer vision optimization.',
    keyTakeaways: [
      'Exploring AI-BMS State-of-Health battery research pipelines with strict unit testing',
      'Focusing on maintainable TypeScript frontends and clean FastAPI backends',
    ],
    tags: ['PostGIS', 'Docker', 'Pytest', 'Architecture'],
    verificationStatus: 'Verified',
  },
];

