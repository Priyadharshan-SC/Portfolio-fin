import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

interface NavbarProps {
  activeSection: string;
}

const chapterLinks = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'skills', num: '03', label: 'Skills' },
  { id: 'projects', num: '04', label: 'Projects' },
  { id: 'experience', num: '05', label: 'Experience' },
  { id: 'coding-profiles', num: '06', label: 'Coding' },
  { id: 'contact', num: '07', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [chaptersOpen, setChaptersOpen] = useState(false);

  return (
    <>
      {/* Exact Reference Centered Metallic Frosted Pill Navbar */}
      <header className="fixed top-4 sm:top-[22px] left-0 right-0 z-50 px-4">
        <div className="max-w-[860px] mx-auto relative">
          <nav
            aria-label="Primary Navigation"
            className="metallic-pill rounded-full px-6 sm:px-8 py-3 flex items-center justify-between gap-4 sm:gap-6"
          >
            {/* Left Identity (exact clean two-line typography from reference) */}
            <a href="#home" className="leading-tight shrink-0 group">
              <span className="font-sans font-bold text-sm sm:text-base text-[#15171C] block group-hover:text-[#357da8] transition-colors">
                {profile.fullName}
              </span>
              <span className="font-sans text-xs text-[#4A515B] block">
                Software Developer
              </span>
            </a>

            {/* Right Clean Minimal Links + Integrated Chapter Switcher */}
            <div className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#15171C] shrink-0">
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-[#357da8] transition-colors"
              >
                {profile.email}
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#357da8] transition-colors"
              >
                Resume
              </a>
              <a
                href={profile.socials[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#357da8] transition-colors"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={() => setChaptersOpen(!chaptersOpen)}
                aria-label="Toggle chapter index"
                aria-expanded={chaptersOpen}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15171C]/8 hover:bg-[#15171C] text-[#15171C] hover:text-[#BAFF2D] font-mono text-xs font-semibold transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{chapterLinks.find((c) => c.id === activeSection)?.num || '01'}</span>
              </button>
            </div>

            {/* Compact Tablet / Mobile Toggle */}
            <button
              type="button"
              onClick={() => setChaptersOpen(!chaptersOpen)}
              aria-label="Open chapter navigation"
              aria-expanded={chaptersOpen}
              className="lg:hidden size-11 rounded-full bg-white/80 border border-white flex items-center justify-center text-[#15171C]"
            >
              {chaptersOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </nav>

          {/* Clean Dropdown Menu */}
          <AnimatePresence>
            {chaptersOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="max-h-[70dvh] overflow-y-auto mt-2 rounded-2xl metallic-pill p-4 shadow-2xl"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 lg:mb-0">
                  {chapterLinks.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setChaptersOpen(false)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-center transition-colors ${activeSection === item.id
                        ? 'bg-[#15171C] text-[#BAFF2D] font-semibold'
                        : 'bg-white/75 text-[#15171C] hover:bg-white'
                        }`}
                    >
                      <span className="font-mono text-xs mr-1.5 opacity-70">{item.num}</span>
                      {item.label}
                    </a>
                  ))}
                </div>
                <div className="lg:hidden flex flex-wrap items-center justify-center gap-x-4 pt-2 border-t border-black/10 text-xs font-medium text-[#15171C]">
                  <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                    Resume
                  </a>
                  <a href={profile.socials[1].url} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
};
