import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface HardwareWordProps {
  word: string;
  interactive?: boolean;
  size?: 'hero' | 'shelf' | 'footer';
}

const collageStyles = [
  { bg: '#EFE7D6', ink: '#171715', border: '#8F826C', accent: '#BAFF2D', rotate: -3 },
  { bg: '#27292D', ink: '#F8FAFC', border: '#111214', accent: '#BAFF2D', rotate: 2 },
  { bg: '#D6C7AE', ink: '#171715', border: '#756651', accent: '#FF6B35', rotate: -1.5 },
  { bg: '#3B4248', ink: '#F8FAFC', border: '#1C2024', accent: '#38BDF8', rotate: 3 },
  { bg: '#F4EDE0', ink: '#171715', border: '#9C8F7A', accent: '#BAFF2D', rotate: -2 },
  { bg: '#2B3A35', ink: '#F5F2E9', border: '#16211D', accent: '#BAFF2D', rotate: 1.5 },
];

export const HardwareWord: React.FC<HardwareWordProps> = ({
  word,
  interactive = true,
  size = 'shelf',
}) => {
  const chars = word.split('');
  const [lit, setLit] = useState<number[]>([0, 2, 4, 6]);

  const toggle = (idx: number) => {
    if (!interactive) return;
    setLit((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const dims =
    size === 'hero'
      ? 'w-14 h-16 sm:w-16 sm:h-20 lg:w-20 lg:h-24 text-3xl sm:text-5xl lg:text-6xl'
      : size === 'footer'
        ? 'w-12 h-14 sm:w-16 sm:h-20 text-2xl sm:text-4xl'
        : 'w-10 h-12 sm:w-14 sm:h-16 lg:w-16 lg:h-20 text-2xl sm:text-4xl lg:text-5xl';

  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 align-middle">
      {chars.map((char, idx) => {
        if (char === ' ') return <span key={idx} className="w-3 sm:w-6" />;
        const isLit = lit.includes(idx);
        const s = collageStyles[idx % collageStyles.length];
        const isRoundLens = char.toUpperCase() === 'O';

        return (
          <motion.button
            key={idx}
            type="button"
            onClick={() => toggle(idx)}
            whileHover={interactive ? { y: -5, rotate: 0, scale: 1.07 } : undefined}
            whileTap={interactive ? { scale: 0.94 } : undefined}
            aria-pressed={isLit}
            style={{
              backgroundColor: s.bg,
              borderColor: s.border,
              transform: `rotate(${s.rotate}deg)`,
              boxShadow: isLit
                ? `0 8px 20px rgba(4,17,31,0.34), 0 0 14px ${s.accent}66`
                : '0 6px 14px rgba(4,17,31,0.28)',
            }}
            className={`relative ${dims} ${
              isRoundLens ? 'rounded-full' : 'rounded-md'
            } border-2 flex items-center justify-center font-serif font-extrabold select-none overflow-hidden transition-all ${
              interactive ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <span className="absolute inset-0 book-paper-texture opacity-30 pointer-events-none" />

            {isRoundLens ? (
              <span className="absolute inset-1.5 rounded-full border border-dashed border-black/30 pointer-events-none" />
            ) : (
              <span
                className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full transition-all"
                style={{
                  backgroundColor: isLit ? s.accent : 'rgba(120,120,120,0.45)',
                  boxShadow: isLit ? `0 0 8px ${s.accent}` : 'none',
                }}
              />
            )}

            <span
              className="relative z-10 leading-none transition-colors"
              style={{ color: isLit && s.ink === '#F8FAFC' ? s.accent : s.ink }}
            >
              {char}
            </span>
          </motion.button>
        );
      })}
    </span>
  );
};
