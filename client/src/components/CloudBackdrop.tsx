import React from 'react';

/**
 * Full-screen daylight sky backdrop with sculpted realistic billowing clouds.
 * Rendered at z-0 behind main content (z-10) so clouds are always visible.
 */
export const CloudBackdrop: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Daylight Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #4E9AC8 0%, #6EB5DD 36%, #8AC6E6 70%, #64AFD8 100%)',
        }}
      />

      {/* Soft Realistic Layered Cumulus Cloud Formations */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <filter id="cloudSoft" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="42" />
          </filter>
          <filter id="cloudMid" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#F5FAFD" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#CFE8F6" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Broad Horizon Cloud Mass */}
        <g filter="url(#cloudSoft)" opacity="0.88">
          <ellipse cx="220" cy="330" rx="420" ry="180" fill="#FFFFFF" />
          <ellipse cx="1710" cy="360" rx="460" ry="210" fill="#FFFFFF" />
          <ellipse cx="960" cy="960" rx="760" ry="260" fill="#FFFFFF" />
          <ellipse cx="140" cy="920" rx="440" ry="210" fill="#FFFFFF" />
          <ellipse cx="1790" cy="900" rx="440" ry="200" fill="#FFFFFF" />
        </g>

        {/* Sculpted Mid-Ground Cumulus Puffs */}
        <g filter="url(#cloudMid)" fill="url(#cloudGrad)" opacity="0.9">
          {/* Left-center drifting cloud */}
          <circle cx="90" cy="400" r="145" />
          <circle cx="240" cy="340" r="175" />
          <circle cx="385" cy="415" r="130" />
          <circle cx="25" cy="495" r="135" />

          {/* Upper right cloud bank */}
          <circle cx="1510" cy="240" r="155" />
          <circle cx="1690" cy="195" r="195" />
          <circle cx="1860" cy="295" r="155" />
          <circle cx="1370" cy="325" r="115" />

          {/* Lower cloud cushions */}
          <circle cx="620" cy="960" r="190" />
          <circle cx="880" cy="905" r="225" />
          <circle cx="1150" cy="940" r="205" />
          <circle cx="1400" cy="985" r="175" />
        </g>
      </svg>
    </div>
  );
};
