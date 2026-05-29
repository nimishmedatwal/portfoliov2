'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#hero' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Throttle scroll updates using requestAnimationFrame and use a passive listener to avoid blocking
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setScrolled(y > 40);
          ticking = false;
        });
      }
    };
    setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[1000] px-6 py-4 flex items-center justify-between"
        animate={{
          background: scrolled ? 'rgba(5,5,5,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        {/* Logo */}
        <motion.button
          onClick={() => scrollTo('#hero')}
          className="text-xl font-bold tracking-widest active:scale-[0.97] transition-transform duration-160 ease-out"
          style={{ fontFamily: 'Space Grotesk', color: '#f0f0f0' }}
          whileHover={{ color: '#00fff0' }}
          transition={{ duration: 0.2 }}
        >
          NM
          <span style={{ color: '#00fff0', textShadow: '0 0 10px #00fff0' }}>.</span>
        </motion.button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="relative text-sm tracking-wider uppercase transition-colors duration-200 group"
                style={{
                  fontFamily: 'Space Grotesk',
                  color: isActive ? '#00fff0' : 'rgba(240,240,240,0.6)',
                  textShadow: isActive ? '0 0 15px rgba(0,255,240,0.6)' : 'none',
                }}
              >
                {link.label}
                {isActive ? (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px"
                    style={{ background: '#00fff0', boxShadow: '0 0 6px #00fff0' }}
                  />
                ) : (
                  <motion.div
                    className="absolute -bottom-1 left-0 h-px"
                    style={{ background: '#00fff0', boxShadow: '0 0 6px #00fff0' }}
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  />
                )}
              </button>
            );
          })}
          <button
            onClick={() => {
              const event = new KeyboardEvent('keydown', { key: '`', ctrlKey: true });
              window.dispatchEvent(event);
            }}
            className="px-4 py-1.5 text-xs tracking-widest uppercase border rounded-sm transition-all duration-200 active:scale-[0.97] ease-out"
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              borderColor: 'rgba(157,0,255,0.4)',
              color: 'rgba(157,0,255,0.8)',
            }}
            data-hover
          >
            {'>'} Terminal
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-hover
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block h-px w-6"
              style={{ background: '#00fff0' }}
              animate={{
                rotate: mobileOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                y: mobileOpen ? (i === 0 ? 8 : i === 2 ? -8 : 0) : 0,
                opacity: mobileOpen && i === 1 ? 0 : 1,
              }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[999] md:hidden flex flex-col items-center justify-center"
            style={{ background: 'rgba(5,5,5,0.97)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-3xl font-bold tracking-wider uppercase active:scale-[0.97] transition-transform duration-160 ease-out"
                  style={{ fontFamily: 'Space Grotesk', color: '#f0f0f0' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3, ease: 'easeOut' }}
                  whileHover={{ color: '#00fff0', x: 10 }}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
