import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, AlertCircle, Cpu, Layers } from 'lucide-react';
import { ProjectStory } from '../data/projects';
import { GitHubIcon } from './SocialIcons';

interface ProjectStoryModalProps {
  story: ProjectStory | null;
  onClose: () => void;
}

export const ProjectStoryModal: React.FC<ProjectStoryModalProps> = ({ story, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (story) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [story, onClose]);

  return (
    <AnimatePresence>
      {story && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#15171C]/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-2xl text-[#15171C]"
          >
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="px-3 py-1 acid-tape rounded-full font-bold">
                  CASE STUDY {story.number}
                </span>
                <span className="text-[#4A515B] hidden sm:inline">
                  {story.category} • {story.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 text-xs sm:text-sm font-mono text-[#15171C] hover:bg-[#15171C] hover:text-white transition-colors"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <aside className="lg:col-span-4 space-y-6">
                <div>
                  <span className="inline-block font-mono text-xs uppercase tracking-wider px-3 py-1 rounded bg-slate-100 text-[#15171C] mb-2">
                    {story.status}
                  </span>
                  <h3
                    id="story-modal-title"
                    className="font-serif font-bold text-3xl sm:text-4xl text-[#15171C] mb-2"
                  >
                    {story.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A515B] leading-relaxed">
                    {story.tagline}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 font-mono text-xs sm:text-sm">
                  <span className="text-[11px] uppercase tracking-widest text-[#4A515B] block mb-1.5">
                    Story Index
                  </span>
                  {[
                    '01 / Problem & Motivation',
                    '02 / System Architecture',
                    '03 / Technical Decisions',
                    '04 / My Contribution',
                    '05 / Challenges & Results',
                  ].map((ch) => (
                    <div key={ch} className="text-[#15171C] py-1.5 border-b border-slate-200/70 last:border-b-0">
                      {ch}
                    </div>
                  ))}
                </div>

                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#4A515B] block mb-2">
                    Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {story.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[#15171C]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  {story.githubUrl ? (
                    <a
                      href={story.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#15171C] text-white font-semibold text-xs sm:text-sm py-3.5 px-4 rounded-full hover:bg-[#BAFF2D] hover:text-[#15171C] transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>{story.githubNote}</span>
                    </a>
                  ) : (
                    <div className="w-full text-center font-mono text-xs text-[#4A515B] py-3 px-3 rounded-full border border-slate-200 bg-slate-50">
                      {story.githubNote}
                    </div>
                  )}

                  {story.demoUrl ? (
                    <a
                      href={story.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 border border-slate-300 text-[#15171C] font-semibold text-xs sm:text-sm py-3 px-4 rounded-full hover:bg-slate-100 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Live Demo</span>
                    </a>
                  ) : (
                    <div className="w-full text-center font-mono text-xs text-[#4A515B] py-3 px-3 rounded-full border border-slate-200 bg-slate-50">
                      {story.demoNote}
                    </div>
                  )}
                </div>
              </aside>

              <div className="lg:col-span-8 space-y-7 text-base leading-relaxed">
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                  <img
                    src={story.posterImage}
                    alt={`${story.title} Editorial Poster`}
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div>
                  <h4 className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#357da8] font-bold mb-2">
                    01 // The Problem &amp; Motivation
                  </h4>
                  <p className="text-[#15171C] font-medium mb-2.5">{story.problem}</p>
                  <p className="text-[#4A515B]">{story.motivation}</p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <h4 className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#357da8] font-bold mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    02 // System Architecture
                  </h4>
                  <p className="text-[#15171C]">{story.architecture}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#357da8] font-bold mb-3 flex items-center gap-2">
                    <Cpu className="w-4 h-4" />
                    03 // Key Technical Decisions
                  </h4>
                  <ul className="space-y-2.5">
                    {story.technicalDecisions.map((dec, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm sm:text-base"
                      >
                        <span className="font-mono text-xs acid-tape px-2 py-0.5 rounded font-bold shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{dec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-[#357da8] font-bold mb-2">
                      04 // My Contribution
                    </h4>
                    <p className="text-sm sm:text-base text-[#4A515B]">{story.myContribution}</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                    <h4 className="font-mono text-xs uppercase tracking-widest text-amber-700 font-bold mb-2 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4" />
                      05 // Engineering Challenges
                    </h4>
                    <p className="text-sm sm:text-base text-[#4A515B]">{story.challenges}</p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#15171C] text-white">
                  <h4 className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: '#BAFF2D' }}>
                    06 // Verified Status &amp; Outcomes
                  </h4>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {story.results}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
