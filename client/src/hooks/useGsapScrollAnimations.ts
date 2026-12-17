import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers subtle GSAP hero staggered entrance and ScrollTrigger section reveals
 * across the portfolio while respecting prefers-reduced-motion.
 */
export function useGsapScrollAnimations() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const heroItems = gsap.utils.toArray<HTMLElement>('.gsap-hero-item');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const sections = gsap.utils.toArray<HTMLElement>('main > section[id]:not(#home)');
      sections.forEach((section) => {
        const innerTarget = section.firstElementChild as HTMLElement | null;
        gsap.fromTo(
          innerTarget || section,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);

      return () => {
        window.clearTimeout(refreshTimer);
      };
    });

    return () => {
      mm.revert();
    };
  }, []);
}
