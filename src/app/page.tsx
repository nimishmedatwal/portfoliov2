'use client';

import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

import CustomCursor from '@/components/CustomCursor';
import LoadingScreen from '@/components/LoadingScreen';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Achievements from '@/components/Achievements';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import ScrollProgress from '@/components/ScrollProgress';

const Terminal = dynamic(() => import('@/components/Terminal'), { ssr: false });

const SECTION_IDS = ['hero', 'skills', 'experience', 'projects', 'achievements', 'certifications', 'contact'];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [terminalOpen, setTerminalOpen] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // Section observer
  useEffect(() => {
    if (loading) return;
    const observers = SECTION_IDS.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, [loading]);

  // Terminal keyboard shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        setTerminalOpen(prev => !prev);
      }
      if (e.key === 'Escape') setTerminalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <CustomCursor />

      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {!loading && (
        <>
          <ScrollProgress activeSection={activeSection} />
          <Navbar activeSection={activeSection} />

          <main>
            <Hero />
            <Skills />
            <Experience />
            <Projects />
            <Achievements />
            <Certifications />
            <Contact />
          </main>

          {/* Footer */}
          <footer
            className="py-8 text-center border-t px-4"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          >
            <p className="text-xs tracking-widest uppercase" style={{ color: 'rgba(240,240,240,0.2)', fontFamily: 'Space Grotesk' }}>
              Nimish Medatwal · {new Date().getFullYear()}
              <span className="hidden md:inline">
                {' '}· Press{' '}
                <kbd
                  className="px-1.5 py-0.5 rounded text-xs"
                  style={{ background: 'rgba(0,255,240,0.1)', border: '1px solid rgba(0,255,240,0.2)', color: '#00fff0' }}
                >
                  Ctrl + `
                </kbd>{' '}
                for terminal
              </span>
            </p>
          </footer>

          {/* Terminal Easter Egg */}
          <AnimatePresence>
            {terminalOpen && (
              <Terminal onClose={() => setTerminalOpen(false)} />
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
}
