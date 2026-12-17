import React from 'react';
import { profile } from '../data/profile';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full py-10 px-5 sm:px-10 lg:px-16">
      <div className="w-full metallic-pill rounded-3xl p-6 sm:p-9">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-black/10">
          <div className="flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-full bg-[#15171C] text-white font-serif font-bold text-sm flex items-center justify-center shadow-sm">
              {profile.monogram}
            </span>
            <div>
              <span className="font-serif font-bold text-xl text-[#15171C] block leading-none mb-1">
                {profile.closingMotto}
              </span>
              <span className="font-mono text-xs text-[#4A515B] uppercase tracking-widest">
                {profile.issueLabel}
              </span>
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm font-medium text-[#4A515B]">
            <a href="#home" className="hover:text-[#15171C] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#15171C] transition-colors">About</a>
            <a href="#skills" className="hover:text-[#15171C] transition-colors">Skills</a>
            <a href="#projects" className="hover:text-[#15171C] transition-colors">Projects</a>
            <a href="#experience" className="hover:text-[#15171C] transition-colors">Experience</a>
            <a href="#coding-profiles" className="hover:text-[#15171C] transition-colors">Coding</a>
            <a href="#contact" className="hover:text-[#15171C] transition-colors">Contact</a>
          </nav>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[#4A515B]">
          <span>&copy; {year} {profile.fullName}.</span>
          <span>Coimbatore, Tamil Nadu, India</span>
        </div>
      </div>
    </footer>
  );
};
