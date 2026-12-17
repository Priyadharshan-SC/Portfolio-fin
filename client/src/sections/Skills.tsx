import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Box,
  ChevronDown,
  Cpu,
  Layers,
  Terminal,
} from 'lucide-react';
import { skillDrawers, SkillDrawer, TechEntry } from '../data/skills';
import { projectStories, ProjectStory } from '../data/projects';

const findRelatedProjects = (tech: TechEntry): ProjectStory[] => {
  const tokenMap: Record<string, string[]> = {
    python: ['python', 'fastapi'],
    'python-be': ['python', 'fastapi'],
    fastapi: ['fastapi'],
    react: ['react'],
    javascript: ['react', 'javascript', 'typescript'],
    tailwind: ['react', 'tailwind'],
    yolo: ['yolo', 'yolo11', 'yolov8'],
    cv: ['computer vision', 'yolo', 'pcb'],
    dl: ['yolo', 'pytorch'],
    ml: ['xgboost', 'ml'],
    postgresql: ['postgis', 'postgresql'],
    sqlite: ['sqlite', 'sqlalchemy'],
    redis: ['redis'],
    git: ['git', 'github'],
    github: ['github'],
    docker: ['docker'],
    rest: ['websocket', 'rest'],
  };

  const needles = tokenMap[tech.id] || [tech.name.toLowerCase()];

  return projectStories.filter((project) => {
    const haystack = [
      ...project.technologies,
      project.architecture,
      project.summary,
      project.githubNote,
    ]
      .join(' ')
      .toLowerCase();

    return needles.some((needle) => haystack.includes(needle));
  });
};

const findDrawerForTech = (techId: string): SkillDrawer => {
  return (
    skillDrawers.find((drawer) => drawer.technologies.some((t) => t.id === techId)) ||
    skillDrawers[0]
  );
};

export const Skills: React.FC = () => {
  // Default two drawers pulled open so 3D bay depth + keycaps are immediately tangible
  const [openDrawers, setOpenDrawers] = useState<string[]>(['languages', 'aiml']);
  const [selectedTech, setSelectedTech] = useState<TechEntry>(skillDrawers[5].technologies[0]);

  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 18 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 2]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -3]);

  const activeDrawer = useMemo(() => findDrawerForTech(selectedTech.id), [selectedTech.id]);
  const relatedProjects = useMemo(() => findRelatedProjects(selectedTech), [selectedTech]);

  const toggleDrawer = (id: string) => {
    setOpenDrawers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="skills" className="w-full py-20 sm:py-28 px-5 sm:px-10 lg:px-16 overflow-x-clip">
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Header Bar with High Contrast Over Sky & Clouds */}
        <div className="mb-12">
          <h2 className="font-serif font-bold text-4xl sm:text-6xl lg:text-7xl text-[#15171C] leading-[1.03] tracking-tight">
            Interactive{' '}
            <span className="inline-block italic font-normal px-3 py-0.5 rounded-xl bg-white/80 backdrop-blur-sm border border-white shadow-sm">
              Engineering Chest
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: True 3D Sculptural Walnut Engineering Chest */}
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="lg:col-span-7 cabinet-perspective relative pt-6 pb-8"
          >
            {/* Coiled Braided Cables Draped on Left Exterior of Cabinet (Reference-Inspired Detail) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 320"
              className="hidden xl:block absolute -left-14 top-16 w-24 h-72 pointer-events-none z-0 drop-shadow-lg"
            >
              <path
                d="M 105 18 C 35 18, 28 95, 54 135 C 78 170, 22 225, 58 270 C 78 294, 100 286, 108 258"
                fill="none"
                stroke="#1c2128"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 105 32 C 52 44, 18 112, 42 155 C 66 196, 18 242, 48 292"
                fill="none"
                stroke="#2e3540"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 105 46 C 58 64, 44 128, 66 174 C 82 206, 62 246, 86 266"
                fill="none"
                stroke="#BAFF2D"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
            </svg>

            {/* 3D Animated Cabinet Outer Frame */}
            <motion.div
              style={{
                rotateY,
                rotateX,
                transformStyle: 'preserve-3d',
              }}
              className="relative z-10 transition-shadow duration-300"
            >
              {/* TOP CORNICE WOODEN ROOF DECK (Gives true 3D top depth + benchtop props) */}
              <div className="relative mx-3 sm:mx-4">
                <div
                  className="wood-cornice-top h-10 sm:h-12 rounded-t-xl border-x border-t border-[#4b2e16] relative flex items-center justify-between px-6 sm:px-8"
                  style={{
                    transform: 'perspective(900px) rotateX(22deg)',
                    transformOrigin: 'bottom center',
                    boxShadow:
                      'inset 0 2px 0 rgba(255,244,220,0.65), 0 -4px 12px rgba(15,23,42,0.14)',
                  }}
                >
                  {/* Brass Top Corner Trim & Miniature Spec Bench Props resting on lid */}
                  <div className="flex items-center gap-3">
                    <div className="px-2.5 py-0.5 rounded-sm brass-plate font-mono text-[10px] font-bold text-[#3f2c14] tracking-wider flex items-center gap-1.5">
                      <Cpu className="w-3 h-3" />
                      <span>PS-CHEST // MK-II</span>
                    </div>
                    <div className="hidden sm:flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((fin) => (
                        <span
                          key={fin}
                          className="w-1.5 h-5 rounded-t-sm bg-gradient-to-b from-[#d8e0e8] to-[#7e8996] border border-[#4a5460] shadow-sm"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Calibration LED Puck resting on top plank */}
                  <div className="flex items-center gap-2">
                    <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-wider text-[#2f1c0c] font-bold bg-[#f3dfb8]/80 px-2 py-0.5 rounded">
                      {openDrawers.length} / {skillDrawers.length} BAYS PULLED
                    </span>
                    <span className="w-3.5 h-3.5 rounded-full acid-dot border border-[#3a4f10]" />
                  </div>
                </div>
              </div>

              {/* MAIN 3D CARCASS + EXTRUDED RIGHT SIDE WALL */}
              <div className="relative flex items-stretch">
                {/* Main Front Walnut Cabinet Housing */}
                <div className="flex-1 wood-grain-walnut rounded-2xl p-3 sm:p-5 border-2 border-[#3b2310] shadow-[0_28px_60px_rgba(12,18,28,0.45)] relative">
                  {/* Top & Bottom Brass Corner Rivet Brackets */}
                  <span className="hidden sm:block absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#e8cb92] rounded-tl pointer-events-none" />
                  <span className="hidden sm:block absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#e8cb92] rounded-tr pointer-events-none" />
                  <span className="hidden sm:block absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#e8cb92] rounded-bl pointer-events-none" />
                  <span className="hidden sm:block absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#e8cb92] rounded-br pointer-events-none" />

                  {/* Recessed Inner Chassis Shadow Well */}
                  <div className="bg-[#1b1109] rounded-xl p-2 sm:p-3 border border-[#472b15] shadow-[inset_0_8px_24px_rgba(0,0,0,0.8)] space-y-2.5">
                    {skillDrawers.map((drawer) => {
                      const isOpen = openDrawers.includes(drawer.id);
                      const hasSelectedChild = drawer.technologies.some(
                        (t) => t.id === selectedTech.id
                      );

                      return (
                        <div
                          key={drawer.id}
                          className={`relative rounded-lg transition-all duration-300 ${isOpen
                            ? 'z-20 translate-y-[-2px] scale-[1.018] shadow-[0_24px_40px_rgba(0,0,0,0.65)]'
                            : 'z-10 hover:translate-y-[-1px]'
                            }`}
                        >
                          {/* PULLED-OUT INTERIOR RECESSED WOODEN TRAY (Renders behind & inside bay when open) */}
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden rounded-t-lg bg-[#24170d] border-x-[6px] border-t-[5px] border-[#6b4627] shadow-[inset_0_10px_20px_rgba(0,0,0,0.65)]"
                              >
                                {/* Inner Birch Side Walls + Recessed Blueprint Bed */}
                                <div className="p-2 sm:p-3 bg-gradient-to-b from-[#332012] to-[#4f331c]">
                                  <div className="tray-recess rounded-md border border-[#967754] p-3 sm:p-4">
                                    <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-[#bfa888]/60">
                                      <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#5d4729]">
                                        {drawer.title} Compartment
                                      </span>
                                      <span className="font-mono text-[11px] font-semibold text-[#6b5335]">
                                        {drawer.technologies.length} modules mounted
                                      </span>
                                    </div>

                                    {/* 3D Mechanical Keycap Technology Modules */}
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                                      {drawer.technologies.map((tech) => {
                                        const isActive = selectedTech.id === tech.id;
                                        return (
                                          <button
                                            key={tech.id}
                                            type="button"
                                            onClick={() => setSelectedTech(tech)}
                                            className={`group relative text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer active:translate-y-[3px] ${isActive
                                              ? 'bg-[#15171C] text-white border-[#15171C] keycap-3d-active'
                                              : 'bg-gradient-to-b from-white to-[#eee5d3] text-[#15171C] border-[#cfc2ab] keycap-3d hover:from-[#fffdf8] hover:to-[#f4ead7]'
                                              }`}
                                          >
                                            <div className="flex items-center justify-between gap-2 mb-1">
                                              <span
                                                className={`w-2 h-2 rounded-full transition-colors ${isActive
                                                  ? 'acid-dot'
                                                  : 'bg-[#b8ad98] group-hover:bg-[#357da8]'
                                                  }`}
                                              />
                                              <span
                                                className={`font-mono text-[9px] uppercase tracking-wider ${isActive ? 'text-[#BAFF2D]' : 'text-[#6c6457]'
                                                  }`}
                                              >
                                                SPEC
                                              </span>
                                            </div>
                                            <span
                                              className={`font-sans font-bold text-sm block leading-tight ${isActive ? 'text-[#BAFF2D]' : 'text-[#15171C]'
                                                }`}
                                            >
                                              {tech.name}
                                            </span>
                                            <span
                                              className={`font-mono text-[10px] block truncate mt-0.5 ${isActive ? 'text-slate-300' : 'text-[#5b5346]'
                                                }`}
                                            >
                                              {tech.role}
                                            </span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* FRONT 3D WOODEN DRAWER FACEPLATE (Slides Forward as the Front Lip) */}
                          <button
                            type="button"
                            onClick={() => toggleDrawer(drawer.id)}
                            aria-expanded={isOpen}
                            className={`w-full drawer-wood px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 text-left cursor-pointer transition-all ${isOpen ? 'rounded-b-lg' : 'rounded-lg'
                              }`}
                          >
                            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                              {/* Riveted Brass Index Plaque */}
                              <div className="brass-plate px-2.5 sm:px-3 py-1 rounded flex items-center gap-1.5 shrink-0">
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${isOpen || hasSelectedChild ? 'bg-[#15171C]' : 'bg-[#7d623b]'
                                    }`}
                                />
                                <span className="font-mono text-xs font-bold text-[#15171C]">
                                  {drawer.number.replace('DRAWER // ', '')}
                                </span>
                              </div>

                              {/* High-Contrast Parchment Label Strip Mounted on Wood */}
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h3 className="font-serif font-bold text-lg sm:text-xl text-[#fffdf9] drop-shadow-[0_1px_2px_rgba(25,14,6,0.75)] truncate">
                                    {drawer.title}
                                  </h3>
                                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#2a190c]/55 text-[#f7e7cc] border border-[#ecd0a6]/25">
                                    {drawer.technologies.length}
                                  </span>
                                </div>
                                <p className="text-xs text-[#fff4e3]/90 truncate hidden sm:block drop-shadow-[0_1px_1px_rgba(25,14,6,0.65)]">
                                  {drawer.subtitle}
                                </p>
                              </div>
                            </div>

                            {/* 3D Sculpted Brass Cup Handle + Pull Indicator */}
                            <div className="flex items-center gap-3 shrink-0">
                              <div
                                className="hidden sm:flex brass-cup-handle w-16 h-5 rounded-full items-center justify-between px-2 transition-transform"
                                aria-hidden="true"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#4a3212]/70" />
                                <span className="w-6 h-1 rounded-full bg-[#4a3212]/35" />
                                <span className="w-1.5 h-1.5 rounded-full bg-[#4a3212]/70" />
                              </div>
                              <div className="w-7 h-7 rounded-full bg-[#2a180b]/45 border border-[#f3d8ad]/35 flex items-center justify-center">
                                <ChevronDown
                                  className={`w-4 h-4 text-[#fff7e8] transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#BAFF2D]' : ''
                                    }`}
                                />
                              </div>
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Visible 3D Extruded Right Wooden Side Cheek */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex w-6 md:w-8 flex-col justify-between py-6 bg-gradient-to-b from-[#6d4525] via-[#4a2d16] to-[#2e1a0b] border-y-2 border-r-2 border-[#231307] rounded-r-2xl shadow-2xl -ml-1.5"
                  style={{
                    transform: 'perspective(900px) rotateY(-24deg)',
                    transformOrigin: 'left center',
                  }}
                >
                  <div className="mx-auto w-2 h-8 rounded-full brass-plate opacity-85" />
                  <div className="mx-auto w-1.5 h-24 rounded-full bg-[#231308]/70" />
                  <div className="mx-auto w-2 h-8 rounded-full brass-plate opacity-85" />
                </div>
              </div>

              {/* BOTTOM PLINTH & TURNED BRASS FEET + DESK CAST SHADOW */}
              <div className="mx-4 sm:mx-6">
                <div className="h-4 bg-gradient-to-b from-[#54341b] to-[#2b180a] rounded-b-xl border-x border-b border-[#1c0f05] shadow-md" />
                <div className="flex justify-between px-6 sm:px-10">
                  <div className="w-8 h-3 rounded-b-md bg-gradient-to-b from-[#d8b46e] to-[#7a5b28] border-x border-b border-[#423012]" />
                  <div className="w-8 h-3 rounded-b-md bg-gradient-to-b from-[#d8b46e] to-[#7a5b28] border-x border-b border-[#423012]" />
                </div>
                <div
                  aria-hidden="true"
                  className="h-6 -mt-1 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(12,18,28,0.42)_0%,transparent_72%)]"
                />
              </div>
            </motion.div>
          </div>

          {/* RIGHT: 3D Brushed Benchtop Hardware Spec Console */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              key={selectedTech.id}
              initial={{ opacity: 0.75, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl bg-white border-2 border-[#e3e7ed] border-b-[8px] border-b-[#15171C] border-r-[6px] border-r-[#272b33] p-6 sm:p-9 shadow-[0_26px_55px_rgba(4,17,31,0.22)] relative overflow-hidden"
            >
              {/* Subtle Brass Corner Mounting Screws */}
              <span className="absolute top-3.5 left-3.5 w-2.5 h-2.5 rounded-full bg-slate-200 border border-slate-400/70" />
              <span className="absolute top-3.5 right-3.5 w-2.5 h-2.5 rounded-full bg-slate-200 border border-slate-400/70" />

              {/* Dark Hardware Oscilloscope Top Bezel */}
              <div className="rounded-2xl bg-[#15171C] text-white p-5 sm:p-6 mb-6 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-15 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(186,255,45,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(186,255,45,0.22) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />

                <div className="relative z-10 flex items-center justify-between gap-3 mb-4 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 acid-tape px-3 py-1 rounded-full font-bold">
                    <Terminal className="w-3.5 h-3.5" />
                    SPECIMEN BAY // {activeDrawer.number.replace('DRAWER // ', '')}
                  </span>
                  <span className="text-[#BAFF2D] uppercase font-semibold truncate">
                    {selectedTech.role}
                  </span>
                </div>

                <h3 className="relative z-10 font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-2">
                  {selectedTech.name}
                </h3>
                <p className="relative z-10 font-mono text-xs text-slate-300 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#BAFF2D] shrink-0" />
                  <span>{activeDrawer.title}</span>
                </p>
              </div>

              {/* Practical Context */}
              <div className="mb-6">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#4A515B] font-bold block mb-2">
                  Engineering Application
                </span>
                <p className="text-base sm:text-lg text-[#15171C] leading-relaxed">
                  {selectedTech.context}
                </p>
              </div>

              {/* Cross-Referenced Real Projects */}
              <div className="mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#4A515B] font-bold block mb-2.5">
                  Verified Systems Using {selectedTech.name}
                </span>
                {relatedProjects.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {relatedProjects.map((project) => (
                      <a
                        key={project.id}
                        href="#projects"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-300 hover:border-[#15171C] text-xs font-semibold text-[#15171C] transition-colors"
                      >
                        <span className="font-mono text-[10px] text-[#357da8]">
                          {project.number}
                        </span>
                        <span>{project.title}</span>
                        <ArrowUpRight className="w-3 h-3 text-[#4A515B]" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-[#4A515B]">
                    Core foundational & academic coursework skill ({activeDrawer.accentNote}).
                  </p>
                )}
              </div>

              {/* Sibling Compartment Switcher */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4A515B]">
                  <Box className="w-3.5 h-3.5 text-[#15171C]" />
                  <span>Quick Switch ({activeDrawer.title}):</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeDrawer.technologies.map((sibling) => (
                    <button
                      key={sibling.id}
                      type="button"
                      onClick={() => setSelectedTech(sibling)}
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer ${sibling.id === selectedTech.id
                        ? 'bg-[#15171C] text-[#BAFF2D]'
                        : 'bg-slate-100 text-[#4A515B] hover:bg-slate-200 hover:text-[#15171C]'
                        }`}
                    >
                      {sibling.name}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
