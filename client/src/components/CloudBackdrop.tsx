import React from 'react';

/**
 * Realistic sunlit sky gradient with gently moving multi-layer clouds.
 * Rendered at z-0 behind transparent WebGL canvas and content (z-10).
 */
export const CloudBackdrop: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
      aria-hidden="true"
      style={{
        background:
          'linear-gradient(180deg, #368EC2 0%, #5BA9D8 45%, #8FD0EC 80%, #B6E3F2 100%)',
      }}
    >
      {/* Drifting Sunlit Cumulus Texture Layer */}
      <img
        src="/sky-clouds.jpg"
        alt=""
        className="w-full h-full object-cover object-center opacity-65 animate-cloud-slow"
      />

      {/* Soft Upper Parallax Cloud Wisps */}
      <div className="absolute inset-0 animate-cloud-puff opacity-25">
        <div
          className="absolute -left-24 top-16 w-[44vw] h-[28vh] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 72%)',
          }}
        />
        <div
          className="absolute -right-24 top-28 w-[42vw] h-[30vh] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 72%)',
          }}
        />
      </div>
    </div>
  );
};
