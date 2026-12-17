import React, { useState, useEffect } from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { HardwareWord } from '../components/TechCollageTypography';
import { RetroMonitorHero } from '../components/RetroMonitorHero';

const statusPhrases = [
  'building intelligent systems',
  'training computer vision models',
  'shipping scalable backend APIs',
];

export const Hero: React.FC = () => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedStatus, setTypedStatus] = useState('building intelligent systems');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = statusPhrases[phraseIdx];
    if (prefersReduced) {
      setTypedStatus(target);
      return;
    }

    let timer: number;
    if (!deleting && typedStatus.length < target.length) {
      timer = window.setTimeout(() => setTypedStatus(target.slice(0, typedStatus.length + 1)), 55);
    } else if (!deleting && typedStatus.length === target.length) {
      timer = window.setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && typedStatus.length > 0) {
      timer = window.setTimeout(() => setTypedStatus(target.slice(0, typedStatus.length - 1)), 30);
    } else {
      setDeleting(false);
      setPhraseIdx((p) => (p + 1) % statusPhrases.length);
    }
    return () => window.clearTimeout(timer);
  }, [typedStatus, deleting, phraseIdx]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full pt-28 pb-6 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Issue Corner Stamps */}
      <div className="w-full px-6 sm:px-10 lg:px-14 flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-widest text-white drop-shadow-sm mb-4">
        <span className="inline-flex items-center gap-2 font-semibold">
          <span className="text-lg leading-none">+</span>
          {profile.issueLabel}
        </span>
        <span className="inline-flex items-center gap-2 font-semibold">
          COIMBATORE, IN — SOFTWARE DEVELOPER
          <span className="text-lg leading-none">+</span>
        </span>
      </div>

      {/* Centered Editorial Cover Content */}
      <div className="w-full px-4 sm:px-8 text-center relative z-10 my-auto">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl border border-white/70 bg-[#15171C]/25 backdrop-blur-md font-mono text-xs sm:text-sm text-white mb-6 shadow-md">
          <span className="w-2.5 h-2.5 rounded-full acid-dot" />
          <span className="text-white/90">currently:</span>
          <span className="font-semibold text-white">{typedStatus}</span>
          <span
            className="w-2 h-4 animate-pulse inline-block"
            style={{ backgroundColor: '#BAFF2D' }}
            aria-hidden="true"
          />
        </div>

        {/* Monumental Mixed Typography Hero Headline */}
        <h1 className="font-serif font-bold text-5xl sm:text-7xl lg:text-[106px] xl:text-[120px] text-white leading-[0.96] tracking-tight drop-shadow-[0_6px_24px_rgba(4,17,31,0.18)] mb-6">
          <span className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            <span>Code.</span>
            <HardwareWord word="Build." size="hero" />
          </span>
          <span className="block italic font-semibold mt-2">Think Beyond.</span>
        </h1>

        {/* Readable High-Contrast Intro */}
        <p className="text-base sm:text-xl lg:text-2xl text-[#15171C] max-w-3xl mx-auto leading-relaxed font-semibold mb-8">
          I&apos;m Priyadharshan, a Software Developer who turns{' '}
          <span className="acid-tape px-2 py-0.5 font-bold rounded-sm">every problem</span>{' '}
          into meaningful digital solutions through{' '}
          <span className="acid-tape px-2 py-0.5 font-bold rounded-sm">engineering</span>.
        </p>

        {/* Primary & Secondary CTAs with explicit guaranteed dark fill */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-2">
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 bg-[#15171C] text-white font-semibold text-sm sm:text-base px-8 py-4 rounded-full hover:bg-[#BAFF2D] hover:text-[#15171C] transition-all shadow-xl"
          >
            <span>Explore My Work</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 metallic-pill text-[#15171C] font-semibold text-sm sm:text-base px-8 py-4 rounded-full hover:bg-white transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      {/* Centerpiece Retro CRT Monitor + Flanking Floating Papers */}
      <RetroMonitorHero />
    </section>
  );
};
