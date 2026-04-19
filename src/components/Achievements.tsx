'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const achievements = [
  {
    title: 'Best Hack — Hacklipse',
    org: 'ACM Society · 24hr Hackathon',
    description: 'Won Best Hack at Hacklipse, a 24-hour hackathon organised by ACM Society. Built ServerScope — a real-time distributed server monitoring system with Rust, Django & Kafka.',
    icon: '🏆',
    color: '#ffd700',
    year: '2023',
    link: 'https://devfolio.co/projects/server-scope-6b31',
    linkLabel: 'View Project',
  },
  {
    title: 'Best First Year Team',
    org: 'Makeathon — MLH Sponsored',
    description: 'Recognised as Best First Year Team at Makeathon, an MLH-sponsored event. Built BEML Connect — an offline-to-cloud data sync system for heavy machinery.',
    icon: '🥇',
    color: '#00fff0',
    year: '2022',
    link: 'https://drive.google.com/file/d/1s4NfDDLQnfXC1wuxvvIcIpt9t67UmrUC/view',
    linkLabel: 'View Certificate',
  },
  {
    title: 'B.E. Computer Engineering',
    org: 'Thapar Institute · GPA 8.31',
    description: 'Bachelor of Engineering in Computer Engineering, specialisation in Data Science. GPA 8.31 — while shipping at 4 companies, contributing to open source, and winning hackathons.',
    icon: '🎓',
    color: '#9d00ff',
    year: '2021–2025',
    link: 'https://thapar.edu',
    linkLabel: 'Thapar Institute',
  },
];

function ScratchCard({ achievement, index }: { achievement: typeof achievements[0]; index: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const isDrawingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const W = container.clientWidth;
    const H = container.clientHeight;
    canvas.width = W;
    canvas.height = H;

    const ctx = canvas.getContext('2d')!;

    // Fill scratch layer
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, W, H);

    // Grid pattern over scratch layer
    ctx.strokeStyle = `${achievement.color}22`;
    ctx.lineWidth = 0.5;
    for (let x = 0; x < W; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Scratch text
    ctx.fillStyle = achievement.color + '33';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦ SCRATCH TO REVEAL ✦', W / 2, H / 2 - 8);
    ctx.fillStyle = 'rgba(240,240,240,0.2)';
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText('drag cursor here', W / 2, H / 2 + 12);

    ctx.globalCompositeOperation = 'destination-out';

    const scratch = (x: number, y: number) => {
      const rect = canvas.getBoundingClientRect();
      const sx = x - rect.left;
      const sy = y - rect.top;
      ctx.beginPath();
      ctx.arc(sx, sy, 28, 0, Math.PI * 2);
      ctx.fill();

      // Check coverage
      const data = ctx.getImageData(0, 0, W, H).data;
      let transparent = 0;
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] < 128) transparent++;
      }
      const pct = (transparent / (W * H)) * 100;
      setScratchPct(pct);
      if (pct > 25 && !revealed) {
        setRevealed(true);
        // Particle burst
        for (let p = 0; p < 20; p++) {
          const particle = document.createElement('div');
          particle.className = 'cursor-particle';
          const r = canvas.getBoundingClientRect();
          particle.style.left = `${r.left + r.width / 2}px`;
          particle.style.top = `${r.top + r.height / 2}px`;
          const angle = (p / 20) * Math.PI * 2;
          const dist = 40 + Math.random() * 60;
          particle.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
          particle.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
          particle.style.background = achievement.color;
          document.body.appendChild(particle);
          setTimeout(() => particle.remove(), 600);
        }
      }
    };

    const onDown = (e: MouseEvent | TouchEvent) => {
      isDrawingRef.current = true;
      const touch = 'touches' in e ? e.touches[0] : e;
      scratch(touch.clientX, touch.clientY);
    };
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawingRef.current) return;
      const touch = 'touches' in e ? e.touches[0] : e;
      scratch(touch.clientX, touch.clientY);
    };
    const onUp = () => { isDrawingRef.current = false; };

    canvas.addEventListener('mousedown', onDown);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseup', onUp);
    canvas.addEventListener('touchstart', onDown, { passive: true });
    canvas.addEventListener('touchmove', onMove, { passive: true });
    canvas.addEventListener('touchend', onUp);

    return () => {
      canvas.removeEventListener('mousedown', onDown);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseup', onUp);
    };
  }, [achievement.color, revealed]);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      {/* Revealed content underneath */}
      <div
        ref={containerRef}
        className="relative rounded-sm overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: `1px solid ${achievement.color}22`,
          minHeight: '220px',
          height: 'auto',
        }}
      >
        {/* Top accent */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${achievement.color}, transparent)` }}
        />

        {/* Content */}
        <div className="relative p-6 flex flex-col justify-between" style={{ minHeight: '220px' }}>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{achievement.icon}</span>
              <div>
                <div
                  className="text-xs tracking-widest uppercase"
                  style={{ color: achievement.color, fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {achievement.year}
                </div>
                <div className="text-xs" style={{ color: 'rgba(240,240,240,0.4)' }}>
                  {achievement.org}
                </div>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#f0f0f0', fontFamily: 'Space Grotesk' }}>
              {achievement.title}
            </h3>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(240,240,240,0.5)' }}>
              {achievement.description}
            </p>
          </div>
          {achievement.link && (
            <a
              href={achievement.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase transition-opacity hover:opacity-70"
              style={{ color: achievement.color, fontFamily: 'JetBrains Mono, monospace' }}
              data-hover
            >
              {achievement.linkLabel} ↗
            </a>
          )}
        </div>

        {/* Scratch canvas overlay */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 rounded-sm"
            style={{ cursor: 'none', zIndex: 2 }}
          />
        )}

        {/* Fully revealed state */}
        {revealed && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ background: `radial-gradient(ellipse at center, ${achievement.color}08, transparent 70%)` }}
          />
        )}
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#00fff0', fontFamily: 'JetBrains Mono, monospace' }}>
            05 / Achievements
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: '#f0f0f0' }}>
            Recognition
          </h2>
          <p className="mt-3 text-sm" style={{ color: 'rgba(240,240,240,0.4)' }}>
            Scratch to reveal each achievement
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {achievements.map((a, i) => (
          <ScratchCard key={i} achievement={a} index={i} />
        ))}
      </div>
    </section>
  );
}
