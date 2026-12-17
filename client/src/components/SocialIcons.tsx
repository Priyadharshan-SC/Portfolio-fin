import React from 'react';

interface IconProps {
  className?: string;
}

export const GitHubIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const LeetCodeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M14.7 3.8L8.4 10.1a4.8 4.8 0 0 0 0 6.8l2.5 2.5a4.8 4.8 0 0 0 6.8 0l2-2"
      stroke="#FFA116"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.8 6.7l3-3"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M12.5 13.5h8"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
  </svg>
);

export const CodeChefIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M6.5 11.5a3.5 3.5 0 0 1 2.2-6.2A3.8 3.8 0 0 1 12 3.5a3.8 3.8 0 0 1 3.3 1.8 3.5 3.5 0 0 1 2.2 6.2V16a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-4.5z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path d="M8.5 15h7M7 20.5h10" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
    <circle cx="10" cy="11.5" r="0.9" fill="currentColor" />
    <circle cx="14" cy="11.5" r="0.9" fill="currentColor" />
  </svg>
);

export const HackerRankIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.5L20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 8v8M12.5 8v8M8.5 12h4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect x="14.5" y="13.5" width="3" height="2.4" rx="0.5" fill="#00EA64" />
  </svg>
);

export const CRCPressLogo: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5V5.5z"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <path
      d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5a1.5 1.5 0 0 0 1.5-1.5V5.5z"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <circle cx="16.5" cy="9.5" r="1.4" fill="#BAFF2D" stroke="currentColor" strokeWidth="1.2" />
    <path d="M6.5 8.5h2.5M6.5 11.5h2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const NPTELLogo: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="12" cy="12" r="3" fill="#BAFF2D" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2L18 18M18 6l-1.8 1.8M7.8 16.2L6 18"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

export const HackathonBoltIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M13 2L4.5 13.5H11L9.5 22L19.5 10.5H13L13 2Z"
      fill="#BAFF2D"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const InfosysNodeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.9" />
    <path
      d="M9 9.5L6.5 12 9 14.5M15 9.5L17.5 12 15 14.5M13 8.5L11 15.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AcademicCrestIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M2.5 9.5L12 4.5l9.5 5-9.5 5-9.5-5z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M6.5 11.7V16.5c0 1.4 2.5 2.7 5.5 2.7s5.5-1.3 5.5-2.7v-4.8M20.5 10.2v5.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="20.5" cy="17" r="1.2" fill="#BAFF2D" stroke="currentColor" strokeWidth="1" />
  </svg>
);
