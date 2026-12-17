export interface CodingPlatform {
  id: 'github' | 'leetcode' | 'codechef' | 'hackerrank';
  name: string;
  handle: string;
  url: string;
  isLiveApi: boolean;
  headlineMetricLabel: string;
  headlineMetricValue: string;
  focusAreas: string[];
  abstract: string;
}

export const codingPlatforms: CodingPlatform[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@Priyadharshan-SC',
    url: 'https://github.com/Priyadharshan-SC',
    isLiveApi: true,
    headlineMetricLabel: 'Public Repositories',
    headlineMetricValue: '15',
    focusAreas: ['OptiInspect AI', 'TN-HEALTHBRIDGE', 'AI-BMS', 'RecoverAI'],
    abstract:
      'Hosts production prototypes, hackathon architectures, and academic ML experiments fetched live via the public GitHub REST API.',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: '@dharshan_08',
    url: 'https://leetcode.com/u/dharshan_08/',
    isLiveApi: false,
    headlineMetricLabel: 'Verified Profile',
    headlineMetricValue: 'u/dharshan_08',
    focusAreas: ['Arrays & Hashing', 'Graphs & Trees', 'Dynamic Programming'],
    abstract:
      'Algorithmic problem solving focused on data-structure tradeoffs, graph traversals, sliding-window invariants, and optimal time-space bounds.',
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    handle: '@sunraku_22',
    url: 'https://www.codechef.com/users/sunraku_22',
    isLiveApi: false,
    headlineMetricLabel: 'Verified Profile',
    headlineMetricValue: 'users/sunraku_22',
    focusAreas: ['Timed Contests', 'C++ STL', 'Greedy & Math'],
    abstract:
      'Competitive programming practice tackling timed algorithmic division challenges, constructive proofs, and fast C++ STL implementations.',
  },
  {
    id: 'hackerrank',
    name: 'HackerRank',
    handle: '@prdharshan13',
    url: 'https://www.hackerrank.com/profile/prdharshan13',
    isLiveApi: false,
    headlineMetricLabel: 'Verified Profile',
    headlineMetricValue: 'prdharshan13',
    focusAreas: ['Python', 'SQL Queries', 'Problem Solving'],
    abstract:
      'Structured language mastery tracks emphasizing clean Python decomposition, relational SQL joins/aggregations, and core implementation.',
  },
];

export const verifiedGithubLanguages = [
  { name: 'Python', count: 5 },
  { name: 'TypeScript', count: 4 },
  { name: 'JavaScript / HTML', count: 3 },
  { name: 'Jupyter Notebooks', count: 2 },
  { name: 'Shell / Docs', count: 1 },
];
