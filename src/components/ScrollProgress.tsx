'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function ScrollProgress({ activeSection }: { activeSection: string }) {
  const { scrollYProgress } = useScroll();
  // Soften the spring further to avoid high-frequency updates during scroll
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 30, damping: 18, restDelta: 0.002, restSpeed: 0.002 });
  const scaleX = smoothProgress;

  return (
    <>
      {/* Top progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-px origin-left z-[1001]"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #9d00ff, #00fff0)',
          boxShadow: '0 0 10px #00fff0',
        }}
      />

      {/* Section dots - right side */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[1000] hidden md:flex flex-col gap-3">
        {sections.map(s => {
          const isActive = activeSection === s.id;
          return (
            <button
              key={s.id}
              onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative flex items-center justify-end gap-2"
              title={s.label}
              data-hover
            >
              {/* Label */}
              <span
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs tracking-widest uppercase whitespace-nowrap"
                style={{ color: isActive ? '#00fff0' : 'rgba(240,240,240,0.4)', fontFamily: 'Space Grotesk' }}
              >
                {s.label}
              </span>
              {/* Dot */}
              <motion.div
                className="rounded-full"
                animate={{
                  width: isActive ? 12 : 6,
                  height: isActive ? 12 : 6,
                  background: isActive ? '#00fff0' : 'rgba(240,240,240,0.25)',
                  boxShadow: isActive ? '0 0 10px #00fff0, 0 0 20px rgba(0,255,240,0.4)' : 'none',
                }}
                transition={{ duration: 0.3 }}
              />
            </button>
          );
        })}
      </div>
    </>
  );
}
