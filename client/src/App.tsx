import { MotionConfig } from 'framer-motion';
import { CloudBackdrop } from './components/CloudBackdrop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { CodingProfiles } from './sections/CodingProfiles';
import { Contact } from './sections/Contact';
import { useScrollSection } from './hooks/useScrollSection';
import { useGsapScrollAnimations } from './hooks/useGsapScrollAnimations';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'coding-profiles',
  'contact',
];

export default function App() {
  const activeSection = useScrollSection(SECTION_IDS);
  useGsapScrollAnimations();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#15171C]">
        {/* Daylight Sky & Clouds rendered at z-0 */}
        <CloudBackdrop />
        {/* Subtle Print Grain */}
        <div className="zine-grain" aria-hidden="true" />

        <Navbar activeSection={activeSection} />

        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <CodingProfiles />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
