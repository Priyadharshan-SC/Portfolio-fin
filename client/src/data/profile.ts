export interface ScannerField {
  code: string;
  label: string;
  value: string;
  detail: string;
  unlockAt: number; // Scanner percentage threshold (0..100)
}

export const profile = {
  monogram: 'PS',
  name: 'Priyadharshan',
  fullName: 'Priyadharshan Santhanam',
  issueLabel: 'NO. 001 — PORTFOLIO ISSUE',
  location: 'Coimbatore, Tamil Nadu',
  role: 'Software Developer | B.E. CSE (AI & ML)',
  heroPrimaryLines: ['Code.', 'Build.', 'Think Beyond.'],
  heroAltLines: ['Engineer.', 'Explore.', 'Create.'],
  heroIntro:
    "I'm Priyadharshan, a Software Developer who enjoys turning complex problems into meaningful digital solutions.",
  email: 'priyadharshansanthanams@gmail.com',
  resumeUrl: '/resume.pdf',
  profileImage: '/profile.jpg',
  aboutParagraphs: [
    "I'm Priyadharshan Santhanam, a Computer Science and Engineering student specializing in AI & ML.",
    'I enjoy solving engineering problems, exploring software architecture and developing practical applications.',
  ],
  scannerFields: [
    {
      code: '01 // NAME',
      label: 'Identity',
      value: 'Priyadharshan Santhanam',
      detail: 'Software Developer & Undergraduate Researcher',
      unlockAt: 15,
    },
    {
      code: '02 // EDUCATION',
      label: 'Academic Track',
      value: 'B.E. CSE (AI & ML) — CGPA 8.62 / 10',
      detail: 'KPR Institute of Engineering & Technology (Sept 2024 – Apr 2028) • No Active Backlogs • XII: 92.8%',
      unlockAt: 35,
    },
    {
      code: '03 // INTERESTS',
      label: 'Engineering Interests',
      value: 'Software Architecture, Backend APIs & Applied AI/ML',
      detail: 'Computer vision pipelines, healthcare interoperability, and spatial web systems',
      unlockAt: 55,
    },
    {
      code: '04 // PHILOSOPHY',
      label: 'Personal Philosophy',
      value: 'Clarity before complexity. Verified truth over assumptions.',
      detail: 'Designing systems where edge cases, uncertainty states, and interfaces are transparent.',
      unlockAt: 75,
    },
    {
      code: '05 // PROFILE',
      label: 'Developer Profile',
      value: 'Builder & Co-Author (CRC Press 2025)',
      detail: 'Combining full-stack engineering with reproducible machine learning workflows.',
      unlockAt: 92,
    },
  ] as ScannerField[],
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/Priyadharshan-SC',
      handle: '@Priyadharshan-SC',
      verified: true,
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/priyadharshansanthanam/',
      handle: 'in/priyadharshansanthanam',
      verified: true,
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/dharshan_08/',
      handle: '@dharshan_08',
      verified: true,
    },
    {
      name: 'CodeChef',
      url: 'https://www.codechef.com/users/sunraku_22',
      handle: '@sunraku_22',
      verified: true,
    },
    {
      name: 'HackerRank',
      url: 'https://www.hackerrank.com/profile/prdharshan13',
      handle: '@prdharshan13',
      verified: true,
    },
  ],
  closingMotto: 'Dream. Code. Innovate.',
};

