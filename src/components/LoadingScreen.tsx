'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const modules = [
  'Initializing render engine...',
  'Loading spatial geometry...',
  'Compiling shader programs...',
  'Establishing WebGL context...',
  'Mounting particle systems...',
  'Calibrating physics engine...',
  'Loading experience modules...',
  'System ready.',
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [moduleIndex, setModuleIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const duration = 2800;
    const interval = 30;
    const steps = duration / interval;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      const pct = Math.min(100, Math.round((current / steps) * 100));
      setProgress(pct);
      setModuleIndex(Math.min(modules.length - 1, Math.floor((pct / 100) * modules.length)));

      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 700);
        }, 400);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: '#050505' }}
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } }}
        >
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `linear-gradient(rgba(0,255,240,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,240,0.3) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />

          {/* Glowing orb */}
          <div
            className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ background: 'radial-gradient(circle, #00fff0 0%, #9d00ff 50%, transparent 100%)' }}
          />

          {/* Name build-up */}
          <div className="relative z-10 text-center mb-16">
            <motion.div
              className="text-6xl font-bold tracking-widest mb-2"
              style={{ fontFamily: 'Space Grotesk', color: '#f0f0f0' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {'NIMISH'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: -40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: 'easeOut' }}
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
            <motion.div
              className="text-6xl font-bold tracking-widest"
              style={{ fontFamily: 'Space Grotesk', color: '#00fff0', textShadow: '0 0 30px rgba(0,255,240,0.6)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {'MEDATWAL'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.07, duration: 0.4, ease: 'easeOut' }}
                  style={{ display: 'inline-block' }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Module text with scanline effect */}
          <motion.div
            className="relative z-10 mb-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative inline-block">
              <p
                className="text-sm tracking-widest uppercase"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: '#00fff0', opacity: 0.7 }}
              >
                {modules[moduleIndex]}
              </p>
              {/* Scanline overlay for GPU aesthetic */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background: 'repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,255,240,0.1) 1px, rgba(0,255,240,0.1) 2px)',
                  pointerEvents: 'none',
                }}
                animate={{ opacity: [0, 0.2, 0] }}
                transition={{ duration: 0.08, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Progress bar with non-linear easing */}
          <motion.div
            className="relative z-10 w-80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex justify-between mb-2">
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#888' }}>LOADING</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#00fff0' }}>
                {progress}%
              </span>
            </div>
            <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.1)' }}>
              <motion.div
                className="h-full"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #9d00ff, #00fff0)',
                  boxShadow: '0 0 10px #00fff0',
                }}
                transition={{
                  duration: 0.1,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
