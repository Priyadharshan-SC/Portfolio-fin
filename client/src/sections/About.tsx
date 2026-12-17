import React, { useState, useEffect, useRef } from 'react';
import { ScanLine, RotateCw, CheckCircle2, Lock } from 'lucide-react';
import { profile } from '../data/profile';

export const About: React.FC = () => {
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [autoRan, setAutoRan] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const runScan = () => {
    setScanProgress(0);
    setIsScanning(true);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || autoRan) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAutoRan(true);
          runScan();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [autoRan]);

  useEffect(() => {
    if (!isScanning) return;
    const timer = window.setInterval(() => {
      setScanProgress((p) => {
        if (p >= 100) {
          setIsScanning(false);
          return 100;
        }
        return Math.min(100, p + 4);
      });
    }, 35);
    return () => window.clearInterval(timer);
  }, [isScanning]);

  return (
    <section id="about" ref={sectionRef} className="w-full py-20 sm:py-28 px-5 sm:px-10 lg:px-16">
      <div className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-white/40">
          <div className="flex items-center gap-3">
            <span className="acid-tape font-mono font-bold text-xs px-3.5 py-1 rounded-full shadow-sm">
              CHAPTER 02 // IDENTITY SCAN
            </span>
            <span className="font-mono text-sm text-white uppercase tracking-widest font-semibold">
              ID · PRIYADHARSHAN
            </span>
          </div>
          <span className="font-mono text-sm font-bold text-white">
            SCANNING {scanProgress}%
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Biometric Scanner Frame (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-3xl overflow-hidden bg-[#15171C] border-4 border-white/90 aspect-[4/4.2] shadow-2xl">
              <img
                src={profile.profileImage}
                alt={profile.fullName}
                className="w-full h-full object-cover transition-all duration-150"
                style={{
                  filter: `grayscale(${Math.max(0, 100 - scanProgress)}%) contrast(1.08)`,
                }}
              />
              <div className="absolute inset-0 crt-scanlines pointer-events-none" />
              <div
                className="absolute left-0 right-0 h-1 shadow-[0_0_16px_#BAFF2D]"
                style={{ top: `${scanProgress}%`, backgroundColor: '#BAFF2D' }}
              />
              <div
                className="absolute top-4 left-4 font-mono text-xs px-3 py-1 rounded-full font-bold"
                style={{ backgroundColor: '#15171C', color: '#BAFF2D' }}
              >
                <ScanLine className="w-3.5 h-3.5 inline mr-1.5" />
                {scanProgress < 100 ? `SCANNING ${scanProgress}%` : 'IDENTITY VERIFIED'}
              </div>
            </div>

            <div className="metallic-pill p-5 rounded-2xl space-y-3">
              <div className="flex items-center gap-3">
                <label htmlFor="about-scrub" className="font-mono text-xs text-[#15171C] uppercase font-bold">
                  Scrub
                </label>
                <input
                  id="about-scrub"
                  type="range"
                  min={0}
                  max={100}
                  value={scanProgress}
                  onChange={(e) => {
                    setIsScanning(false);
                    setScanProgress(Number(e.target.value));
                  }}
                  className="w-full accent-[#15171C] cursor-pointer"
                />
              </div>
              <button
                type="button"
                onClick={runScan}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#15171C] text-white text-sm font-mono font-semibold hover:bg-[#BAFF2D] hover:text-[#15171C] transition-colors shadow-md"
              >
                <RotateCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
                <span>{isScanning ? 'Scanning Subject...' : 'Re-Run Identity Scan'}</span>
              </button>
            </div>
          </div>

          {/* Right Narrative & Progressive Dossier (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white/95 rounded-3xl p-7 sm:p-10 shadow-xl border border-white space-y-4">
              <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-[#15171C] leading-[1.12]">
                {profile.aboutParagraphs[0]}
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-[#4A515B] leading-relaxed">
                {profile.aboutParagraphs[1]}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.scannerFields.map((field, idx) => {
                const unlocked = scanProgress >= field.unlockAt;
                return (
                  <div
                    key={field.code}
                    className={`p-5 sm:p-6 rounded-2xl transition-all shadow-md ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    } ${
                      unlocked
                        ? 'bg-white border border-white opacity-100'
                        : 'bg-white/60 border border-white/60 opacity-70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs font-bold text-[#357da8]">
                        {field.code}
                      </span>
                      {unlocked ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] acid-tape px-2.5 py-0.5 rounded-full font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          REVEALED
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#4A515B]">
                          <Lock className="w-3.5 h-3.5" />
                          {field.unlockAt}%
                        </span>
                      )}
                    </div>
                    {unlocked ? (
                      <>
                        <p className="font-serif font-bold text-xl sm:text-2xl text-[#15171C] mb-1">
                          {field.value}
                        </p>
                        <p className="text-sm sm:text-base text-[#4A515B] leading-relaxed">
                          {field.detail}
                        </p>
                      </>
                    ) : (
                      <p className="font-mono text-sm text-[#4A515B] tracking-widest">
                        [██████████ SCAN TO DECRYPT]
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
