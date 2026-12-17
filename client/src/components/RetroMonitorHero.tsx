import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { profile } from '../data/profile';

type PhosphorMode = 'mono' | 'lime' | 'amber';

const PHOSPHOR_FILTERS: Record<PhosphorMode, { cssFilter: string; tintBg: string; label: string }> = {
  mono: {
    cssFilter: 'grayscale(100%) contrast(1.16) brightness(0.98)',
    tintBg: 'transparent',
    label: 'MONO',
  },
  lime: {
    cssFilter: 'grayscale(100%) contrast(1.22) brightness(0.95)',
    tintBg: 'rgba(130, 225, 35, 0.22)',
    label: 'PHOS',
  },
  amber: {
    cssFilter: 'grayscale(100%) contrast(1.2) sepia(0.65) brightness(0.96)',
    tintBg: 'rgba(245, 165, 35, 0.2)',
    label: 'AMBR',
  },
};

export const RetroMonitorHero: React.FC = () => {
  const [scanPct, setScanPct] = useState(68);
  const [verified, setVerified] = useState(false);
  const [phosphor, setPhosphor] = useState<PhosphorMode>('mono');

  const stageRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setScanPct((prev) => {
        if (prev >= 100) {
          setVerified(true);
          return 100;
        }
        return prev + 2;
      });
    }, 55);
    return () => window.clearInterval(timer);
  }, []);

  const restartScan = () => {
    setVerified(false);
    setScanPct(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    if (!stageRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const activePhosphor = PHOSPHOR_FILTERS[phosphor];

  return (
    <div className="relative w-full px-5 sm:px-10 lg:px-14 mt-6">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
        {/* Left Floating Drafted Architecture Sheet + Bounding Box */}
        <div className="hidden lg:flex lg:col-span-3 flex-col items-start justify-end pb-10">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-60"
          >
            <div className="relative border-[1.5px] border-[#BAFF2D] p-2.5 rotate-[-7deg]">
              <span
                className="absolute -top-4 left-2 font-mono font-bold text-xs px-2.5 py-0.5 shadow-sm"
                style={{ backgroundColor: '#BAFF2D', color: '#15171C' }}
              >
                Idea 97%
              </span>
              <div className="h-32 bg-[#fbf7ee]/95 rounded-sm shadow-2xl p-3.5 flex flex-col justify-between border border-[#d6c8ad]">
                <svg viewBox="0 0 180 64" className="w-full h-16 stroke-[#357da8]/65" fill="none" strokeWidth="1.5">
                  <rect x="8" y="14" width="38" height="24" rx="3" />
                  <rect x="70" y="14" width="42" height="24" rx="3" stroke="#15171C" />
                  <circle cx="152" cy="26" r="13" stroke="#7ea818" strokeWidth="2" />
                  <path d="M46 26h24M112 26h27" strokeDasharray="3 3" />
                </svg>
                <div className="flex items-center justify-between font-mono text-[10px] text-[#4A515B] border-t border-dashed border-[#cbbda0] pt-1.5">
                  <span>FIG.01 // ARCH</span>
                  <span>v2.4</span>
                </div>
              </div>
            </div>
            <p className="mt-4 font-sans text-sm text-[#15171C] bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg font-semibold inline-block shadow-sm">
              ideas never stay on one page ↗
            </p>
          </motion.div>
        </div>

        {/* Center Retro Sci-Fi 3D Workstation CRT Monitor */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: 1400 }}
          className="lg:col-span-6 flex flex-col items-center relative"
        >
          <motion.div
            style={{ rotateY, rotateX, transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-[395px] sm:max-w-[445px]"
          >
            {/* Draped Vintage Coiled CRT Cable on Right Edge */}
            <svg
              aria-hidden="true"
              viewBox="0 0 70 160"
              className="hidden sm:block absolute -right-10 bottom-10 w-14 h-36 pointer-events-none z-0 drop-shadow-md"
            >
              <path
                d="M 4 18 C 36 18, 52 54, 34 86 C 18 114, 52 136, 36 156"
                fill="none"
                stroke="#2c2924"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M 4 18 C 36 18, 52 54, 34 86 C 18 114, 52 136, 36 156"
                fill="none"
                stroke="#6b6356"
                strokeWidth="2"
                strokeDasharray="4 5"
                strokeLinecap="round"
              />
            </svg>

            {/* Subject Identification Tab Perched on Upper Bezel */}
            <div className="flex items-center justify-between px-4 -mb-2.5 relative z-20">
              <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-t bg-[#2b2722] text-[#e5d8bf] border border-[#5f523e] border-b-0">
                UNIT // MK-84 CRT
              </span>
              <span
                className="border font-mono text-xs font-bold px-3 py-0.5 shadow-md"
                style={{
                  borderColor: '#BAFF2D',
                  backgroundColor: '#15171C',
                  color: '#BAFF2D',
                }}
              >
                PRIYADHARSHAN
              </span>
            </div>

            {/* Outer Sculpted 3D Cream-Amber CRT Chassis */}
            <div className="relative z-10 rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#ebe0cc] via-[#d7c3a1] to-[#b59c76] border-2 border-[#7b6749] border-b-[7px] border-r-[5px] border-b-[#614f35] border-r-[#6e5b3f] shadow-[0_28px_60px_rgba(4,17,31,0.36),inset_0_2px_1px_rgba(255,255,255,0.75)]">
              {/* Top Casing Ventilation Grooves */}
              <div className="flex items-center justify-between px-2 mb-2.5">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5, 6].map((slot) => (
                    <span key={slot} className="w-3 h-1 rounded-full bg-[#7e6a4c]/55 shadow-inner" />
                  ))}
                </div>
                <span className="font-mono text-[9px] tracking-widest text-[#56452d] font-bold">
                  OPTICAL TELEMETRY MONITOR
                </span>
              </div>

              {/* Deep Sunken Inner CRT Tunnel Bezel */}
              <div className="rounded-xl p-2 bg-[#23201c] border border-[#12100d] shadow-[inset_0_6px_16px_rgba(0,0,0,0.92),0_1px_0_rgba(255,255,255,0.45)]">
                {/* Convex Curved Phosphor Glass Viewport */}
                <div
                  onClick={restartScan}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      restartScan();
                    }
                  }}
                  title="Click CRT screen to re-run subject scan"
                  className="relative rounded-lg overflow-hidden bg-[#121512] border-2 border-[#39342c] aspect-[4/3.55] cursor-pointer group"
                >
                  {/* Properly Aligned Portrait: Anchored cleanly so full head & shoulders frame inside CRT */}
                  <img
                    src={profile.profileImage}
                    alt={profile.fullName}
                    className="w-full h-full object-cover transition-all duration-300"
                    style={{
                      objectPosition: '50% 12%',
                      filter: activePhosphor.cssFilter,
                    }}
                  />

                  {/* Interactive Phosphor Color Wash */}
                  {activePhosphor.tintBg !== 'transparent' && (
                    <div
                      className="absolute inset-0 mix-blend-screen pointer-events-none"
                      style={{ backgroundColor: activePhosphor.tintBg }}
                    />
                  )}

                  {/* Subtle CRT Scanlines + Barrel Curvature Vignette + Curved Glass Glare */}
                  <div className="absolute inset-0 crt-scanlines pointer-events-none" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse at center, transparent 58%, rgba(8, 12, 10, 0.58) 100%), linear-gradient(128deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 28%, transparent 48%)',
                    }}
                  />

                  {/* Top Glass Micro HUD Overlay */}
                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#15171C]/75 text-[#BAFF2D] backdrop-blur-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#BAFF2D] animate-pulse" />
                      REC // 01
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#15171C]/70 text-white/90">
                      {activePhosphor.label} · 60Hz
                    </span>
                  </div>

                  {/* Clean Targeting Reticle Positioned Safely Below Top HUD & Framing Subject */}
                  <div
                    className="absolute left-6 right-6 top-8 bottom-9 border pointer-events-none"
                    style={{ borderColor: 'rgba(186, 255, 45, 0.68)' }}
                  >
                    <span className="absolute -top-0.5 -left-0.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#BAFF2D]" />
                    <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#BAFF2D]" />
                    <span className="absolute -bottom-0.5 -left-0.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#BAFF2D]" />
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#BAFF2D]" />
                  </div>

                  {/* Active Laser Scan Line */}
                  {!verified && (
                    <div
                      className="absolute left-0 right-0 h-0.5 shadow-[0_0_14px_#BAFF2D] pointer-events-none"
                      style={{ top: `${scanPct}%`, backgroundColor: '#BAFF2D' }}
                    />
                  )}

                  {/* Bottom Biometric Readout Inside Glass */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
                    {verified ? (
                      <span
                        className="font-mono font-bold text-xs px-3 py-1 shadow-md"
                        style={{ backgroundColor: '#BAFF2D', color: '#15171C' }}
                      >
                        ✓ ENGINEER 99.9%
                      </span>
                    ) : (
                      <div
                        className="w-full bg-[#15171C]/90 px-3 py-1 flex items-center justify-between gap-2 font-mono text-xs"
                        style={{ color: '#BAFF2D' }}
                      >
                        <span>SCANNING</span>
                        <div className="flex-1 h-1.5 bg-white/20 overflow-hidden">
                          <div
                            className="h-full"
                            style={{ width: `${scanPct}%`, backgroundColor: '#BAFF2D' }}
                          />
                        </div>
                        <span>{scanPct}%</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Chin Hardware Strip: Phosphor Mode Tactile Buttons + Power LED */}
              <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
                {/* Tactile Phosphor Selector Switches */}
                <div className="flex items-center gap-1.5" role="group" aria-label="CRT phosphor mode">
                  {(['mono', 'lime', 'amber'] as PhosphorMode[]).map((mode) => {
                    const active = phosphor === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPhosphor(mode)}
                        className={`px-2 py-1 rounded text-[9px] font-mono font-bold uppercase border transition-all cursor-pointer ${active
                          ? 'bg-[#15171C] text-[#BAFF2D] border-[#15171C] shadow-inner translate-y-[1px]'
                          : 'bg-[#f4ebd8] text-[#4e3e27] border-[#8b7655] shadow-[0_2px_0_#7c6748] hover:bg-white'
                          }`}
                      >
                        {PHOSPHOR_FILTERS[mode].label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={restartScan}
                  className="font-mono text-[10px] sm:text-[11px] text-[#4e3e27] hover:text-[#15171C] font-bold tracking-wider uppercase cursor-pointer"
                >
                  ↻ RE-SCAN
                </button>

                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full acid-dot border border-black/40" />
                  <span className="w-5 h-3.5 rounded-sm bg-[#2b2620] border border-[#5e513e] flex items-center justify-center">
                    <span className="w-2.5 h-1 rounded-sm bg-[#b59c76]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Swivel Monitor Neck + Retro Sci-Fi Desktop Computer Base Pedestal */}
            <div className="mx-auto w-36 h-3.5 bg-gradient-to-b from-[#8c7758] to-[#ae9775] border-x-2 border-[#645338]" />
            <div className="mx-auto w-[86%] max-w-[360px] rounded-xl bg-gradient-to-b from-[#dfd0b6] via-[#c7b28f] to-[#a7906c] border-2 border-[#766244] border-b-[5px] border-b-[#5b492f] px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3">
              {/* Left 3.5" Floppy Drive Slot & Activity LED */}
              <div className="flex items-center gap-2">
                <div className="w-24 sm:w-28 h-2.5 rounded-sm bg-[#26221d] border border-[#615139] shadow-inner relative flex items-center justify-end pr-1">
                  <span className="w-4 h-1 rounded-sm bg-[#8e7a5c]" />
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]" />
              </div>

              {/* Brushed Metal Model Plate */}
              <span className="font-mono text-[10px] font-bold text-[#3f311c] bg-[#f4ebd8]/80 px-2 py-0.5 rounded border border-[#927d5c]">
                PS-CRT // 84
              </span>
            </div>

            {/* Grounded Ambient Shadow under Workstation */}
            <div
              aria-hidden="true"
              className="mx-auto w-[88%] h-5 -mt-1 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(12,18,28,0.35)_0%,transparent_72%)]"
            />
          </motion.div>
        </div>

        {/* Right Floating Experiment Log Sheet + Progress Bar */}
        <div className="hidden lg:flex lg:col-span-3 flex-col items-end justify-end pb-10">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-60 text-right"
          >
            <div className="relative border-[1.5px] border-[#BAFF2D] p-2.5 rotate-[7deg] inline-block w-56 text-left">
              <span
                className="absolute -top-4 left-2 font-mono font-bold text-xs px-2.5 py-0.5 shadow-sm"
                style={{ backgroundColor: '#BAFF2D', color: '#15171C' }}
              >
                Draft v12 96%
              </span>
              <div className="h-32 bg-[#fbf7ee]/95 rounded-sm shadow-2xl p-3.5 flex flex-col justify-between border border-[#d6c8ad]">
                <div className="font-mono text-[10px] text-[#357da8] font-bold flex justify-between">
                  <span>LOG // EXP-12</span>
                  <span className="text-[#15171C]">OK</span>
                </div>
                <div className="font-mono text-[10px] text-[#15171C] leading-snug space-y-0.5">
                  <div>&gt; model.eval(batch)</div>
                  <div className="text-[#4A515B]">loss: 0.036 · acc: 96.4%</div>
                </div>
                <div className="h-1.5 w-full bg-[#e3d7bf] rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-[#15171C]" />
                </div>
              </div>
            </div>
            <div className="mt-4 bg-[#15171C]/80 backdrop-blur-sm px-3.5 py-2 rounded-xl inline-block text-right shadow-md">
              <div className="flex items-center justify-end gap-2 font-mono text-xs text-white font-semibold">
                <span>loading curiosity...</span>
                <span style={{ color: '#BAFF2D' }}>99%</span>
              </div>
              <div className="w-44 ml-auto h-1.5 bg-white/30 rounded-full overflow-hidden my-1.5">
                <div className="w-[99%] h-full" style={{ backgroundColor: '#BAFF2D' }} />
              </div>
              <p className="font-mono text-[11px] text-white/85">
                stuck at 99% — let it run.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
