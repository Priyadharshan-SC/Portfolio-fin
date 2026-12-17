import { ArrowDownRight, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { HardwareWord } from '../components/TechCollageTypography';
import { HeroCanvas3D } from '../components/HeroCanvas3D';

export const Hero = () => (
    <section id="home" className="text-center px-3">
      <div className="hero-copy">
        <div className="gsap-hero-item hero-status font-mono">
          <span className="acid-dot size-2 rounded-full" />
          Currently training YOLO vision pipeline
        </div>
        <h1 className="gsap-hero-item font-serif font-bold text-white tracking-tight">
          <span className="flex items-center justify-center gap-[0.18em]">
            Code.
            <span className="build-cards relative flex">
              <HardwareWord word="Build." size="hero" />
            </span>
          </span>
          <span className="block italic font-semibold mt-[0.08em]">Think Beyond.</span>
        </h1>

        <p className="gsap-hero-item font-medium text-[#101e30]">
          I&apos;m <strong className="font-bold">Priyadharshan S</strong> (B.E. CSE AI &amp; ML,
          CGPA 8.62). I turn{' '}
          <span className="acid-tape px-1.5 py-0.5 font-semibold inline-block -rotate-1">
            every problem
          </span>{' '}
          into practical software through{' '}
          <span className="acid-tape px-1.5 py-0.5 font-semibold inline-block rotate-1">
            engineering &amp; AI.</span>
        </p>

        {/* Accessible Work & Resume Controls above 3D Canvas */}
        <div className="gsap-hero-item flex flex-wrap items-center justify-center gap-3 hero-actions">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-[#15171C] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full hover:bg-[#BAFF2D] hover:text-[#15171C] transition-colors shadow-lg"
          >
            <span>Explore My Work</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 metallic-pill text-[#15171C] font-semibold text-xs sm:text-sm px-6 py-3 rounded-full hover:bg-white transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>

      <HeroCanvas3D />
    </section>
);
