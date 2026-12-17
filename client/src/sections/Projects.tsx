import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectStories, ProjectStory } from '../data/projects';
import { ProjectStoryModal } from '../components/ProjectStoryModal';

type FilterMode = 'all' | 'engineering' | 'experiment';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [activeStory, setActiveStory] = useState<ProjectStory | null>(null);

  const totalCount = String(projectStories.length).padStart(2, '0');
  const engineeringCount = String(
    projectStories.filter((p) => p.group === 'engineering').length
  ).padStart(2, '0');
  const experimentCount = String(
    projectStories.filter((p) => p.group === 'experiment').length
  ).padStart(2, '0');

  const visibleProjects =
    filter === 'all'
      ? projectStories
      : projectStories.filter((p) => p.group === filter);

  return (
    <section id="projects" className="w-full py-20 sm:py-28 px-5 sm:px-10 lg:px-16">
      <div className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="inline-flex flex-wrap items-center gap-2 metallic-pill p-2 rounded-full">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                filter === 'all' ? 'bg-white text-[#15171C] shadow-sm' : 'text-[#4A515B] hover:text-[#15171C]'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full acid-dot" />
              <span>ALL STORIES {totalCount}</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('engineering')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                filter === 'engineering'
                  ? 'bg-white text-[#15171C] shadow-sm'
                  : 'text-[#4A515B] hover:text-[#15171C]'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>ENGINEERING PROJECTS {engineeringCount}</span>
            </button>
            <button
              type="button"
              onClick={() => setFilter('experiment')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                filter === 'experiment'
                  ? 'bg-white text-[#15171C] shadow-sm'
                  : 'text-[#4A515B] hover:text-[#15171C]'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>BUILD EXPERIMENTS {experimentCount}</span>
            </button>
          </div>

          <span className="font-mono text-sm text-white font-semibold hidden sm:inline drop-shadow-sm">
            Click any magazine cover to open full case study →
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visibleProjects.map((story) => (
            <motion.article
              key={story.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45 }}
              onClick={() => setActiveStory(story)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveStory(story);
                }
              }}
              className="group bg-white rounded-3xl p-5 sm:p-6 shadow-[0_18px_45px_rgba(4,17,31,0.14)] hover:shadow-[0_24px_60px_rgba(4,17,31,0.22)] hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-white flex flex-col justify-between"
            >
              <div>
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-100 mb-5 border border-slate-100">
                  <img
                    src={story.posterImage}
                    alt={`${story.title} Editorial Cover`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-white/95 text-[#15171C] font-mono font-bold text-xs px-3.5 py-1 rounded-full shadow-sm">
                    {story.year}
                  </span>
                  <span
                    className="absolute bottom-3.5 right-3.5 font-mono font-bold text-xs px-3.5 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: '#15171C', color: '#BAFF2D' }}
                  >
                    OPEN CASE STUDY →
                  </span>
                </div>

                <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#15171C] leading-snug mb-4 group-hover:text-[#357da8] transition-colors">
                  {story.cardHeadline}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-lg bg-slate-100 text-[#4A515B]">
                  {story.category}
                </span>
                {story.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-lg bg-slate-100 text-[#4A515B]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectStoryModal story={activeStory} onClose={() => setActiveStory(null)} />
    </section>
  );
};
