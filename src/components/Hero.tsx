'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

const roles = [
  'Software Engineer',
  'Full-Stack Developer',
  'AI/LLM Engineer',
  'Systems Architect',
  'Open Source Contributor',
];

function GlitchText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      if (frame > 20) {
        setDisplay(text);
        clearInterval(interval);
        return;
      }
      setDisplay(
        text
          .split('')
          .map((c, i) => (i < frame ? c : chars[Math.floor(Math.random() * chars.length)]))
          .join('')
      );
    }, 50);
    const loop = setInterval(() => {
      let f2 = 0;
      const inner = setInterval(() => {
        f2++;
        if (f2 > 20) { setDisplay(text); clearInterval(inner); return; }
        setDisplay(
          text.split('').map((c, i) => (i < f2 ? c : chars[Math.floor(Math.random() * chars.length)])).join('')
        );
      }, 40);
    }, 4000);

    return () => { clearInterval(interval); clearInterval(loop); };
  }, [text]);

  return (
    <span style={{ fontFamily: 'JetBrains Mono, monospace', color: '#00fff0' }}>
      {display}
    </span>
  );
}

function RoleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="h-8 overflow-hidden">
      <motion.div
        key={index}
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -30, opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="text-xl md:text-2xl font-medium tracking-wide"
        style={{ color: 'rgba(240,240,240,0.6)' }}
      >
        <GlitchText text={roles[index]} />
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const nameChars = 'NIMISH MEDATWAL'.split('');

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <HeroScene />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(5,5,5,0.4) 60%, rgba(5,5,5,0.9) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 w-full">
        {/* Greeting */}
        <motion.p
          className="text-sm tracking-[0.4em] uppercase mb-6"
          style={{ fontFamily: 'JetBrains Mono, monospace', color: 'rgba(0,255,240,0.6)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          Hello, World. I&apos;m
        </motion.p>

        {/* Name with blur-to-sharp + clip-path entrance */}
        <h1 className="text-[clamp(1.6rem,5.5vw,7rem)] font-bold tracking-tight mb-4 leading-none whitespace-nowrap text-center">
          {nameChars.map((char, i) => (
            <motion.span
              key={i}
              style={{
                display: 'inline-block',
                color: char === ' ' ? 'transparent' : '#f0f0f0',
                textShadow: char !== ' ' ? '0 0 40px rgba(240,240,240,0.1)' : 'none',
              }}
              initial={{
                opacity: 0,
                filter: 'blur(8px)',
                clipPath: 'inset(100% 0 0 0)',
              }}
              animate={{
                opacity: 1,
                filter: 'blur(0px)',
                clipPath: 'inset(0 0 0 0)',
              }}
              transition={{
                delay: 0.3 + i * 0.04,
                duration: 0.6,
                ease: [0.23, 1, 0.32, 1],
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>

        {/* Cyan accent line */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-6"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="h-px flex-1 max-w-24" style={{ background: 'linear-gradient(to right, transparent, #00fff0)' }} />
          <RoleRotator />
          <div className="h-px flex-1 max-w-24" style={{ background: 'linear-gradient(to left, transparent, #00fff0)' }} />
        </motion.div>

        {/* Bio */}
        <motion.p
          className="text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'rgba(240,240,240,0.5)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          Building distributed systems, AI applications, and immersive digital experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 text-sm font-semibold tracking-widest uppercase relative overflow-hidden group active:scale-[0.97] transition-transform duration-160 ease-out"
            style={{ background: 'linear-gradient(135deg, #00fff0, #9d00ff)', color: '#050505', borderRadius: '2px' }}
            data-hover
          >
            <span className="relative z-10">View My Work</span>
          </button>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 text-sm font-semibold tracking-widest uppercase border active:scale-[0.97] transition-transform duration-160 ease-out"
            style={{ borderColor: 'rgba(0,255,240,0.3)', color: 'rgba(240,240,240,0.7)', borderRadius: '2px' }}
            data-hover
          >
            Get In Touch
          </button>
          {/* Social icon links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/nimishmedatwal"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-sm transition-all duration-200 hover:opacity-80 active:scale-[0.97]"
              style={{ border: '1px solid rgba(240,240,240,0.15)', color: 'rgba(240,240,240,0.5)' }}
              data-hover
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/nimishmedatwal/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-sm transition-all duration-200 hover:opacity-80 active:scale-[0.97]"
              style={{ border: '1px solid rgba(0,204,255,0.2)', color: '#00ccff' }}
              data-hover
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="mailto:medatwalnimish@gmail.com"
              className="flex items-center justify-center w-10 h-10 rounded-sm transition-all duration-200 hover:opacity-80 active:scale-[0.97]"
              style={{ border: '1px solid rgba(0,255,240,0.2)', color: '#00fff0' }}
              data-hover
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex gap-8 md:gap-16 justify-center mt-10 md:mt-16 pb-16 md:pb-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          {[
            { value: '1+', label: 'Years Exp.' },
            { value: '4', label: 'Companies' },
            { value: '8.31', label: 'CGPA' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div
                className="text-3xl font-bold"
                style={{ color: '#00fff0', textShadow: '0 0 20px rgba(0,255,240,0.5)', fontFamily: 'Space Grotesk' }}
              >
                {value}
              </div>
              <div className="text-xs tracking-widest uppercase mt-1" style={{ color: 'rgba(240,240,240,0.4)' }}>
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(240,240,240,0.3)', fontFamily: 'Space Grotesk' }}>
          Scroll
        </span>
        <motion.div
          className="w-px h-12"
          style={{ background: 'linear-gradient(to bottom, #00fff0, transparent)' }}
          animate={{ scaleY: [1, 0.5, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
