import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Edit3,
  X,
} from 'lucide-react';
import { BookChapter, journeyChapters } from '../data/experience';
import { HardwareWord } from '../components/TechCollageTypography';

const TOTAL_BOOKS = journeyChapters.length;

// Shortest modular signed offset in [-TOTAL_BOOKS/2, +TOTAL_BOOKS/2]
const getCircularOffset = (index: number, position: number): number => {
  const raw = (((index - position) % TOTAL_BOOKS) + TOTAL_BOOKS) % TOTAL_BOOKS;
  return raw > TOTAL_BOOKS / 2 ? raw - TOTAL_BOOKS : raw;
};

interface CoverTheme {
  bg: string;
  text: string;
  tapeBg: string;
  tapeText: string;
  variant:
    | 'forest'
    | 'hackathons'
    | 'research'
    | 'internship'
    | 'client'
    | 'community'
    | 'milestones';
}

const COVER_THEMES: Record<string, CoverTheme> = {
  'academic-foundation': {
    bg: '#173E32',
    text: '#FFFFFF',
    tapeBg: '#BAFF2D',
    tapeText: '#15171C',
    variant: 'forest',
  },
  hackathons: {
    bg: '#16181C',
    text: '#FFFFFF',
    tapeBg: '#BAFF2D',
    tapeText: '#15171C',
    variant: 'hackathons',
  },
  research: {
    bg: '#C79227',
    text: '#FFFFFF',
    tapeBg: '#FFFFFF',
    tapeText: '#15171C',
    variant: 'research',
  },
  internship: {
    bg: '#4C82B6',
    text: '#FFFFFF',
    tapeBg: '#F45D7B',
    tapeText: '#FFFFFF',
    variant: 'internship',
  },
  'client-projects': {
    bg: '#1C1E22',
    text: '#FFFFFF',
    tapeBg: '#FACC15',
    tapeText: '#15171C',
    variant: 'client',
  },
  community: {
    bg: '#EAE2D2',
    text: '#15171C',
    tapeBg: '#15171C',
    tapeText: '#FFFFFF',
    variant: 'community',
  },
  'learning-milestones': {
    bg: '#121519',
    text: '#FFFFFF',
    tapeBg: '#BAFF2D',
    tapeText: '#15171C',
    variant: 'milestones',
  },
};

const BookCoverArtwork: React.FC<{
  chapter: BookChapter;
  theme: CoverTheme;
  isCenter: boolean;
}> = ({ chapter, theme, isCenter }) => {
  const isLight = theme.variant === 'community';

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-6 sm:p-7 overflow-hidden select-none">
      {/* Hardcover Linen Texture & Curved Book Spine Hinge + Fore-Edge Paper Stack */}
      <div className="absolute inset-0 book-paper-texture opacity-45 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-5 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(255,255,255,0.22) 5px, rgba(0,0,0,0.25) 10px, transparent 18px)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-1 right-0 w-1.5 pointer-events-none opacity-80"
        style={{
          backgroundImage:
            'repeating-linear-gradient(180deg, rgba(255,252,245,0.5) 0px, rgba(255,252,245,0.5) 2px, rgba(0,0,0,0.16) 2px, rgba(0,0,0,0.16) 3px)',
        }}
      />

      {/* Bespoke Editorial Collage Layer per Chapter */}
      {theme.variant === 'forest' && (
        <>
          <div
            aria-hidden="true"
            className="absolute -right-8 -bottom-8 w-52 h-52 rounded-full border border-[#BAFF2D]/25 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -right-2 -bottom-2 w-36 h-36 rounded-full border border-dashed border-white/25 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute right-5 bottom-16 bg-[#f6f1e6] text-[#15171C] p-2.5 pb-4 w-32 shadow-xl rotate-[4deg] pointer-events-none border border-black/15"
          >
            <div className="font-mono text-[9px] uppercase tracking-wider text-[#173E32] font-bold mb-1">
              CS // AI-ML
            </div>
            <div className="h-14 border border-[#173E32]/25 bg-[#173E32]/10 flex items-center justify-center">
              <svg viewBox="0 0 80 40" className="w-16 h-9 stroke-[#173E32]" fill="none" strokeWidth="1.5">
                <circle cx="40" cy="8" r="4" />
                <circle cx="20" cy="24" r="4" />
                <circle cx="60" cy="24" r="4" />
                <circle cx="10" cy="36" r="3" />
                <circle cx="30" cy="36" r="3" />
                <path d="M40 12 L20 20 M40 12 L60 20 M20 28 L10 33 M20 28 L30 33" />
              </svg>
            </div>
          </div>
        </>
      )}

      {theme.variant === 'hackathons' && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 240 120"
            className="absolute inset-x-0 bottom-14 w-full opacity-90 pointer-events-none"
          >
            <path
              d="M 12 95 L 55 45 L 82 72 L 130 22 L 158 58 L 228 18"
              fill="none"
              stroke="#BAFF2D"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div
            aria-hidden="true"
            className="absolute right-5 bottom-16 w-28 h-24 bg-white p-1.5 pb-4 shadow-2xl rotate-[-5deg] pointer-events-none"
          >
            <img
              src="/posters/optiinspect.jpg"
              alt=""
              className="w-full h-full object-cover grayscale contrast-125"
            />
          </div>
        </>
      )}

      {theme.variant === 'research' && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-16 h-40 bg-[#f6f1e6] p-2.5 shadow-xl border-2 border-[#15171C]/20 pointer-events-none overflow-hidden"
          >
            <img
              src="/posters/healthbridge.jpg"
              alt=""
              className="w-full h-full object-cover grayscale contrast-125"
            />
            <span className="absolute -top-2 left-4 bg-[#BAFF2D] text-[#15171C] font-mono text-[9px] font-bold px-2 py-0.5 shadow">
              XGBOOST // SHAP
            </span>
          </div>
        </>
      )}

      {theme.variant === 'internship' && (
        <>
          {/* Expressive subtle handwritten backdrop arc + stacked vintage Polaroid */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 110"
            className="absolute inset-x-2 top-24 w-full opacity-35 pointer-events-none"
          >
            <path
              d="M 10 65 C 48 20, 95 95, 138 42 C 175 0, 210 75, 250 30"
              fill="none"
              stroke="#FFE4EC"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
          <div
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 bottom-14 w-36 h-40 bg-[#f7f4ec] p-2 pb-6 shadow-2xl rotate-[-3deg] pointer-events-none border border-black/10"
          >
            <img
              src="/profile.jpg"
              alt=""
              className="w-full h-full object-cover grayscale contrast-125"
            />
            <span className="block text-center font-mono text-[9px] font-bold text-[#15171C] mt-1">
              INFOSYS // 2026
            </span>
          </div>
        </>
      )}

      {theme.variant === 'client' && (
        <>
          <img
            src="/posters/tourezy.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale pointer-events-none"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 240 120"
            className="absolute inset-x-0 bottom-14 w-full opacity-90 pointer-events-none"
          >
            <path
              d="M 8 88 L 48 56 L 78 76 L 118 30 L 146 64 L 188 18 L 228 45"
              fill="none"
              stroke="#FACC15"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}

      {theme.variant === 'community' && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(21,23,28,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(21,23,28,0.14) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute right-5 bottom-16 w-32 h-36 bg-[#15171C] text-white p-3 shadow-xl rotate-[4deg] pointer-events-none flex flex-col justify-between"
          >
            <div className="font-mono text-[9px] text-[#BAFF2D]">PEER // NETWORK</div>
            <svg viewBox="0 0 90 60" className="w-full h-16 stroke-white/80" fill="none" strokeWidth="1.5">
              <circle cx="45" cy="30" r="6" fill="#BAFF2D" />
              <circle cx="15" cy="14" r="4" />
              <circle cx="75" cy="14" r="4" />
              <circle cx="18" cy="48" r="4" />
              <circle cx="74" cy="48" r="4" />
              <path d="M45 30 L15 14 M45 30 L75 14 M45 30 L18 48 M45 30 L74 48" />
            </svg>
            <div className="font-mono text-[9px] text-slate-300">WORKSHOPS</div>
          </div>
        </>
      )}

      {theme.variant === 'milestones' && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-16 h-36 rounded-lg overflow-hidden border border-[#BAFF2D]/60 shadow-2xl pointer-events-none"
          >
            <img
              src="/posters/roadintel.jpg"
              alt=""
              className="w-full h-full object-cover opacity-85"
            />
          </div>
        </>
      )}

      {/* Top Metadata & Bold Editorial Book Title */}
      <div className="relative z-10 pl-2">
        <div className="flex items-center justify-between font-mono text-xs opacity-85 mb-3">
          <span>{chapter.chapterNumber}</span>
          <span>{chapter.period}</span>
        </div>

        <span
          className="inline-block font-mono font-bold text-[10px] sm:text-[11px] px-2.5 py-0.5 -rotate-1 mb-3 shadow-sm uppercase tracking-wider"
          style={{ backgroundColor: theme.tapeBg, color: theme.tapeText }}
        >
          {chapter.category}
        </span>

        <h3 className="font-serif font-extrabold text-3xl sm:text-4xl leading-[1.02] tracking-tight mb-2">
          {chapter.spineTitle}
        </h3>

        <p
          className={`text-xs sm:text-sm leading-snug line-clamp-2 max-w-[94%] ${
            isLight ? 'text-[#4A515B]' : 'text-white/90'
          }`}
        >
          {chapter.headline}
        </p>
      </div>

      {/* Bottom Spine Footer Action */}
      <div
        className={`relative z-10 pl-2 pt-3 border-t flex items-center justify-between font-mono text-xs ${
          isLight ? 'border-black/20' : 'border-white/25'
        }`}
      >
        <span className="font-bold tracking-wider">
          {isCenter ? 'CLICK TO OPEN →' : 'BRING TO CENTER'}
        </span>
        <BookOpen className="w-4 h-4 opacity-90" />
      </div>
    </div>
  );
};

export const Experience: React.FC = () => {
  // Continuous modular shelf position (can advance infinitely in either direction!)
  const [scrollPos, setScrollPos] = useState<number>(3);
  const autoGlide =
    typeof window !== 'undefined' && window.matchMedia
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true;
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [bookOpen, setBookOpen] = useState<boolean>(false);

  const posRef = useRef<number>(3);
  const targetPosRef = useRef<number | null>(null);
  const dragStartXRef = useRef<number | null>(null);
  const dragStartPosRef = useRef<number>(3);
  const movedDuringDragRef = useRef<boolean>(false);
  const shelfRef = useRef<HTMLDivElement>(null);

  // Sync nearest active chapter index for dots, pill label, and open book modal
  const activeIdx = ((Math.round(scrollPos) % TOTAL_BOOKS) + TOTAL_BOOKS) % TOTAL_BOOKS;
  const current = journeyChapters[activeIdx];

  const glideToIndex = useCallback((targetIndex: number) => {
    const d = getCircularOffset(targetIndex, posRef.current);
    targetPosRef.current = posRef.current + d;
  }, []);

  const stepBook = useCallback((delta: number) => {
    const base = targetPosRef.current ?? Math.round(posRef.current);
    targetPosRef.current = Math.round(base) + delta;
  }, []);

  // Continuous seamless infinite RAF animation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (targetPosRef.current !== null) {
        const diff = targetPosRef.current - posRef.current;
        if (Math.abs(diff) < 0.002) {
          posRef.current = targetPosRef.current;
          targetPosRef.current = null;
        } else {
          posRef.current += diff * Math.min(1, dt * 10);
        }
        setScrollPos(posRef.current);
      } else if (autoGlide && !isHovering && !isDragging && !bookOpen) {
        // Gentle continuous stream (~0.20 books/sec) creating natural infinite motion
        posRef.current += dt * 0.2;
        setScrollPos(posRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoGlide, isHovering, isDragging, bookOpen]);

  // Pointer drag scrolling across the shelf
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button[data-nav-arrow]')) return;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = posRef.current;
    movedDuringDragRef.current = false;
    targetPosRef.current = null;
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      movedDuringDragRef.current = true;
    }
    posRef.current = dragStartPosRef.current - dx / 320;
    setScrollPos(posRef.current);
  };

  const onPointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartXRef.current = null;
    if (movedDuringDragRef.current) {
      // Softly settle onto the nearest book center when user releases drag
      targetPosRef.current = Math.round(posRef.current);
      setTimeout(() => {
        movedDuringDragRef.current = false;
      }, 0);
    }
  };

  // Horizontal trackpad / shift-wheel support for natural endless browsing
  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      targetPosRef.current = null;
      posRef.current += e.deltaX / 380;
      setScrollPos(posRef.current);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!bookOpen) return;
      if (e.key === 'Escape') setBookOpen(false);
      if (e.key === 'ArrowLeft') stepBook(-1);
      if (e.key === 'ArrowRight') stepBook(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [bookOpen, stepBook]);

  return (
    <section id="experience" className="w-full py-20 sm:py-28 overflow-x-clip">
      {/* 3-Column Editorial Header with High-Contrast Side Notes */}
      <div className="w-full px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 mb-10 text-center lg:text-left">
        <div className="lg:col-span-3 max-w-xs mx-auto lg:mx-0">
          <p className="inline-block bg-white/75 backdrop-blur-md border border-white/90 rounded-2xl px-4 py-3 font-serif text-base sm:text-lg text-[#15171C] leading-snug shadow-sm">
            From college stages to buildathon wins — a continuous shelf of moments that turned curiosity into craft.
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-2.5">
            <span className="font-serif italic font-bold text-5xl sm:text-7xl lg:text-8xl text-[#15171C]">
              The
            </span>
            <HardwareWord word="MAKING OF" size="shelf" />
          </div>
          <div className="mb-4">
            <HardwareWord word="experiences" size="shelf" />
          </div>

          <div
            className="inline-block acid-tape font-mono font-bold text-xs sm:text-sm px-6 py-2 -rotate-2 shadow-lg tracking-wider uppercase"
            style={{ backgroundColor: '#BAFF2D', color: '#15171C' }}
          >
            THAT SHAPED THE ENGINEER
          </div>
        </div>

        <div className="lg:col-span-3 max-w-xs mx-auto lg:ml-auto lg:mr-0 lg:text-right">
          <p className="inline-block bg-white/75 backdrop-blur-md border border-white/90 rounded-2xl px-4 py-3 font-serif text-base sm:text-lg text-[#15171C] leading-snug shadow-sm">
            Seven covers, seven chapters. Drag or glide infinitely — click any center book to read inside.
          </p>
        </div>
      </div>

      {/* Full-Bleed Continuous Infinite 3D Book Monograph Shelf */}
      <div
        ref={shelfRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          onPointerUp();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onWheel={onWheel}
        className="relative w-full py-4 shelf-perspective cursor-grab active:cursor-grabbing touch-pan-y"
      >
        <button
          type="button"
          data-nav-arrow="true"
          onClick={() => stepBook(-1)}
          aria-label="Previous chapter book"
          className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full metallic-pill items-center justify-center text-[#15171C] hover:bg-white transition-all shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          data-nav-arrow="true"
          onClick={() => stepBook(1)}
          aria-label="Next chapter book"
          className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full metallic-pill items-center justify-center text-[#15171C] hover:bg-white transition-all shadow-lg cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Wide Seamless Arc Stage */}
        <div className="relative w-full h-[410px] sm:h-[470px] lg:h-[510px] flex items-center justify-center overflow-hidden">
          {journeyChapters.map((ch, idx) => {
            const offset = getCircularOffset(idx, scrollPos);
            const absOffset = Math.abs(offset);
            const isCenter = absOffset < 0.45;
            const theme = COVER_THEMES[ch.id] || COVER_THEMES['academic-foundation'];

            // Smooth 3D cylindrical bookstore arc math
            const translateX = offset * 338;
            const rotateY = offset * -11.5;
            const translateZ = 95 - absOffset * 82;
            const translateY = Math.pow(absOffset, 1.45) * 9;
            const scale = Math.max(0.76, 1.05 - absOffset * 0.085);
            const zIndex = Math.round(35 - absOffset * 8);
            const opacity =
              absOffset > 3.25 ? 0 : absOffset > 2.5 ? Math.max(0, (3.25 - absOffset) / 0.75) : 1;

            return (
              <div
                key={ch.id}
                onClick={() => {
                  if (movedDuringDragRef.current) return;
                  if (isCenter) {
                    setBookOpen(true);
                  } else {
                    glideToIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isCenter) setBookOpen(true);
                    else glideToIndex(idx);
                  }
                }}
                aria-label={`${ch.chapterNumber} ${ch.spineTitle}`}
                style={{
                  zIndex,
                  opacity,
                  backgroundColor: theme.bg,
                  color: theme.text,
                  transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  willChange: 'transform, opacity',
                }}
                className={`absolute w-[255px] sm:w-[295px] lg:w-[325px] h-[355px] sm:h-[410px] lg:h-[445px] rounded-r-xl rounded-l-sm text-left shadow-[0_28px_56px_rgba(8,18,32,0.42)] border-l-[14px] border-black/40 border-r-[8px] border-r-[#ece4d3] cursor-pointer transition-shadow duration-300 ${
                  isCenter ? 'ring-2 ring-white/95 shadow-[0_34px_70px_rgba(8,18,32,0.52)]' : ''
                }`}
              >
                <BookCoverArtwork chapter={ch} theme={theme} isCenter={isCenter} />
              </div>
            );
          })}
        </div>

        {/* Sleek Scrub Track */}
        <div className="flex flex-col items-center mt-2 px-4">
          {/* Interactive Infinite Shelf Scrub Strip matching reference aesthetic */}
          <div className="w-full max-w-md flex items-center gap-2 bg-white/80 backdrop-blur-md border border-white rounded-full px-3 py-1.5 shadow-sm">
            {journeyChapters.map((ch, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  aria-label={`Jump to ${ch.spineTitle}`}
                  onClick={() => glideToIndex(idx)}
                  className={`flex-1 h-2.5 rounded-full transition-all cursor-pointer ${
                    active ? 'bg-[#15171C]' : 'bg-slate-300/80 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Two-Page Open Book Modal */}
      <AnimatePresence>
        {bookOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBookOpen(false)}
            className="fixed inset-0 z-50 bg-[#15171C]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-3xl overflow-hidden bg-white shadow-2xl border border-white"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div
                  style={{ backgroundColor: current.coverTint }}
                  className="md:col-span-5 p-7 sm:p-9 text-white flex flex-col justify-between min-h-[280px]"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-white/85 mb-6">
                      <span>THE MAKING OF — 00{activeIdx + 1}/00{TOTAL_BOOKS}</span>
                      <button
                        type="button"
                        onClick={() => setBookOpen(false)}
                        aria-label="Close book"
                        className="p-1.5 rounded-full bg-black/25 hover:bg-black/40 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-white/80 block mb-2">
                      {current.category}
                    </span>
                    <h3 className="font-serif font-bold text-3xl sm:text-4xl leading-tight mb-3">
                      {current.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-white/90">{current.organization}</p>
                  </div>

                  <div className="pt-6 mt-8 border-t border-white/25 flex items-center justify-between font-mono text-xs">
                    <span>{current.period}</span>
                    <span className="inline-flex items-center gap-1 bg-black/30 px-3 py-1 rounded-full">
                      {current.verificationStatus === 'Verified' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#BAFF2D]" />
                      ) : (
                        <Edit3 className="w-3.5 h-3.5" />
                      )}
                      {current.verificationStatus}
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7 p-7 sm:p-9 bg-[#faf7f2] text-[#15171C] flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between font-mono text-xs text-[#4A515B] border-b border-slate-200 pb-3">
                      <span>CHAPTER // {current.spineTitle.toUpperCase()}</span>
                      <span>PAGE {activeIdx + 1}</span>
                    </div>

                    <p className="font-serif text-xl sm:text-2xl text-[#15171C] leading-relaxed">
                      {current.narrative}
                    </p>

                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-widest text-[#357da8] font-bold mb-2.5">
                        Highlights &amp; Notes
                      </h4>
                      <ul className="space-y-2">
                        {current.keyTakeaways.map((item, i) => (
                          <li
                            key={i}
                            className="text-sm sm:text-base text-[#4A515B] flex items-start gap-2"
                          >
                            <span className="font-bold text-[#357da8]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {current.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs px-3 py-1 rounded-full bg-white border border-slate-200 text-[#15171C]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => stepBook(-1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-300 text-xs sm:text-sm font-mono hover:bg-[#15171C] hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>PREV</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookOpen(false)}
                      className="font-mono text-xs sm:text-sm text-[#4A515B] hover:text-[#15171C] underline cursor-pointer"
                    >
                      SHELF
                    </button>
                    <button
                      type="button"
                      onClick={() => stepBook(1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#15171C] text-white text-xs sm:text-sm font-mono hover:bg-[#BAFF2D] hover:text-[#15171C] transition-colors cursor-pointer"
                    >
                      <span>NEXT</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
