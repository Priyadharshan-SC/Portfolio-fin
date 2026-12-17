import React from 'react';

interface SectionHeadingProps {
  chapter: string;
  eyebrow: string;
  title: string;
  italicHighlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  chapter,
  eyebrow,
  title,
  italicHighlight,
  subtitle,
  align = 'left',
}) => {
  return (
    <div
      className={`max-w-3xl mb-12 md:mb-16 ${align === 'center' ? 'mx-auto text-center' : 'text-left'
        }`}
    >
      <div
        className={`inline-flex items-center gap-3 font-mono text-xs sm:text-sm uppercase tracking-widest mb-4 ${align === 'center' ? 'justify-center' : ''
          }`}
      >
        <span className="px-3 py-1 bg-[#15171C] text-white rounded-sm font-semibold">
          {chapter}
        </span>
        <span className="text-[#15171C]/80 font-medium">{eyebrow}</span>
      </div>

      <h2 className="font-serif font-bold text-3xl sm:text-5xl lg:text-[54px] text-[#15171C] leading-[1.05] tracking-tight">
        {title}{' '}
        {italicHighlight && (
          <em className="italic font-normal text-[#E14B28]">{italicHighlight}</em>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#4A515B] leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

