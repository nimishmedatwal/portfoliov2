'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const experiences = [
  {
    company: 'Althire AI',
    companyFull: 'Althire AI (Neurotask AI)',
    role: 'Software Development Engineer',
    period: 'Dec 2024 – Dec 2025',
    type: 'Full-Time',
    color: '#00fff0',
    url: null,
    description: 'Built an AI-powered interview platform with real-time voice-driven technical interviews, FSM-based conversational architecture, and full-stack recruiter workspace.',
    highlights: [
      'Real-time voice interviews via WebRTC (LiveKit)',
      'FSM-based conversational AI reducing hallucinations',
      'TalentBoost recruiter workspace (Next.js + FastAPI)',
      'Observability with OpenTelemetry & SigNoz',
      'CI/CD via GitHub Actions + Playwright/Pytest',
    ],
    metrics: [
      { value: 95, label: 'Compute Efficiency', suffix: '%' },
      { value: 3, label: 'AI Products Shipped', suffix: '+' },
    ],
  },
  {
    company: 'Kloudnova LLC',
    companyFull: 'Kloudnova LLC',
    role: 'Software Engineering Intern',
    period: 'Apr 2024 – Jun 2024',
    type: 'Internship',
    color: '#9d00ff',
    url: null,
    description: 'Built scalable backend services on Kubernetes with Dockerized workloads. Optimized caching pipelines and shipped production-ready APIs with infra & product teams.',
    highlights: [
      'Kubernetes + Docker backend deployments',
      'Optimized caching & data pipelines',
      'Production-ready REST API delivery',
    ],
    metrics: [
      { value: 30, label: 'Latency Reduction', suffix: '%' },
      { value: 4, label: 'APIs Built', suffix: '+' },
    ],
  },
  {
    company: 'Thapar University',
    companyFull: 'Thapar Institute of Engineering & Technology',
    role: 'Student Intern',
    period: 'Jan 2024 – Dec 2024',
    type: 'Research',
    color: '#00ccff',
    url: 'https://thapar.edu',
    description: 'Built Python automation pipelines for academic scheduling, applying optimized data structures and containerized modules for reproducible, scalable execution.',
    highlights: [
      'Python scheduling automation pipelines',
      'Priority queues & optimized data structures',
      'Modular, reusable scheduling components',
      'Containerized testing environments',
    ],
    metrics: [
      { value: 95, label: 'Compute Time Reduced', suffix: '%' },
      { value: 12, label: 'Months Duration', suffix: '' },
    ],
  },
  {
    company: 'Zulip',
    companyFull: 'Zulip Open Source',
    role: 'Open Source Contributor',
    period: 'Jul 2023 – May 2024',
    type: 'Open Source',
    color: '#ffd700',
    url: 'https://github.com/zulip/zulip/pulls?q=is%3Apr+is%3Aclosed+author%3Animishmedatwal',
    description: 'Contributed 20+ production PRs across frontend architecture, accessibility, UI bug fixes, and onboarding flows in a large-scale Python/TypeScript codebase.',
    highlights: [
      'Frontend architecture & accessibility (a11y)',
      'Message feed & unread state bug fixes',
      'Navbar redesign & feed behaviour updates',
      'Keyboard navigation & focus management',
      'Search, settings & sidebar improvements',
    ],
    metrics: [
      { value: 20, label: 'PRs Merged', suffix: '+' },
      { value: 10, label: 'Months Active', suffix: '' },
    ],
  },
  {
    company: 'Microsoft LSC, TIET',
    companyFull: 'Microsoft Learn Student Chapter, TIET',
    role: 'Joint Secretary',
    period: 'May 2022 – Apr 2024',
    type: 'Leadership',
    color: '#ff6b35',
    url: null,
    description: 'Led technical coordination for workshops, bootcamps, and student programs. Organised a week-long bootcamp featuring Dr. Richard Stallman with 2000+ participants.',
    highlights: [
      'React.js & Solidity workshops for freshers',
      'Week-long bootcamp with Dr. Richard Stallman',
      '2000+ participants impacted',
      'Mentored teams across hackathons',
    ],
    metrics: [
      { value: 2000, label: 'Participants', suffix: '+' },
      { value: 2, label: 'Years Led', suffix: '' },
    ],
  },
];

function Counter({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 1500;
    const step = duration / target;
    const timer = setInterval(() => {
      start++;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [isVisible, target]);
  return <>{count}{suffix}</>;
}

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Batch intersection callbacks with rAF to avoid layout thrash when many observers fire
    let rafScheduled = false;
    const pending: IntersectionObserverEntry[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => pending.push(e));
      if (!rafScheduled) {
        rafScheduled = true;
        requestAnimationFrame(() => {
          const toProcess = pending.splice(0, pending.length);
          toProcess.forEach(entry => {
            if (entry.isIntersecting) setVisible(true);
          });
          rafScheduled = false;
        });
      }
    }, { threshold: 0.25, rootMargin: '0px 0px -10% 0px' });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className="relative flex-shrink-0 w-full md:w-[440px]"
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Card */}
      <div
        className="relative h-full rounded-sm overflow-hidden group"
        style={{
          background: 'rgba(255,255,255,0.02)',
          border: `1px solid ${exp.color}22`,
          padding: '2rem',
        }}
      >
        {/* Top glow */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${exp.color}, transparent)` }}
        />

        {/* Type badge */}
        <div
          className="inline-flex items-center px-3 py-1 rounded-full text-xs tracking-widest uppercase mb-4"
          style={{
            background: `${exp.color}15`,
            border: `1px solid ${exp.color}33`,
            color: exp.color,
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          {exp.type}
        </div>

        {/* Company */}
        <h3 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Space Grotesk' }}>
          {exp.url ? (
            <a
              href={exp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity inline-flex items-center gap-2"
              style={{ color: '#f0f0f0', textShadow: `0 0 20px ${exp.color}33` }}
              data-hover
              onClick={e => e.stopPropagation()}
            >
              {exp.company}
              <svg className="w-3.5 h-3.5 opacity-40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
            </a>
          ) : (
            <span style={{ color: '#f0f0f0', textShadow: `0 0 20px ${exp.color}33` }}>{exp.company}</span>
          )}
        </h3>

        {/* Glowing underline */}
        <motion.div
          className="h-px mb-3"
          style={{ background: exp.color, boxShadow: `0 0 8px ${exp.color}` }}
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />

        <p className="text-sm mb-1" style={{ color: 'rgba(240,240,240,0.6)', fontFamily: 'Space Grotesk' }}>
          {exp.role}
        </p>
        <p className="text-xs tracking-wider mb-4" style={{ color: 'rgba(240,240,240,0.3)', fontFamily: 'JetBrains Mono, monospace' }}>
          {exp.period}
        </p>

        <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(240,240,240,0.5)' }}>
          {exp.description}
        </p>

        {/* Highlights */}
        <div className="flex flex-col gap-1.5 mb-6">
          {exp.highlights.map(h => (
            <div key={h} className="flex items-center gap-2 text-xs" style={{ color: 'rgba(240,240,240,0.5)' }}>
              <span style={{ color: exp.color }}>▸</span> {h}
            </div>
          ))}
        </div>

        {/* Metrics */}
        <div className="flex gap-6 border-t pt-4" style={{ borderColor: `${exp.color}22` }}>
          {exp.metrics.map(m => (
            <div key={m.label}>
              <div
                className="text-2xl font-bold counter"
                style={{ color: exp.color, fontFamily: 'Space Grotesk', textShadow: `0 0 15px ${exp.color}66` }}
              >
                <Counter target={m.value} suffix={m.suffix} isVisible={visible} />
              </div>
              <div className="text-xs mt-0.5" style={{ color: 'rgba(240,240,240,0.4)' }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ExperienceMobile() {
  return (
    <section className="relative py-16 px-4">
      <div className="max-w-lg mx-auto mb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#00fff0', fontFamily: 'JetBrains Mono, monospace' }}>
            03 / Experience
          </p>
          <h2 className="text-4xl font-bold" style={{ color: '#f0f0f0' }}>
            Work History
          </h2>
        </motion.div>
      </div>
      <div className="max-w-lg mx-auto flex flex-col gap-6">
        {experiences.map((exp, i) => (
          <ExperienceCard key={i} exp={exp} index={i} />
        ))}
      </div>
    </section>
  );
}

export default function Experience() {
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ['start start', 'end end'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-62%']);

  return (
    <div id="experience">
      {/* Mobile layout */}
      <div className="md:hidden">
        <ExperienceMobile />
      </div>

      {/* Desktop scroll-jacked layout */}
      <section className="relative hidden md:block">
        {/* Tall scroll container — height controls how long the pin lasts */}
        <div ref={stickyRef} style={{ height: '400vh' }}>
          <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">

            {/* Section header */}
            <div className="px-6 max-w-6xl mx-auto mb-10 flex-shrink-0">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#00fff0', fontFamily: 'JetBrains Mono, monospace' }}>
                  03 / Experience
                </p>
                <h2 className="text-4xl md:text-5xl font-bold" style={{ color: '#f0f0f0' }}>
                  Work History
                </h2>
              </motion.div>
            </div>

            {/* Horizontally sliding track */}
            <div className="relative overflow-hidden flex-shrink-0">
              <motion.div
                ref={trackRef}
                className="flex gap-6 px-6 pb-8"
                style={{ x, paddingTop: '2rem', width: 'max-content' }}
              >
                {experiences.map((exp, i) => (
                  <ExperienceCard key={i} exp={exp} index={i} />
                ))}
              </motion.div>

              {/* Fade edges */}
              <div className="absolute top-0 left-0 bottom-0 w-16 pointer-events-none"
                style={{ background: 'linear-gradient(to right, #050505, transparent)' }} />
              <div className="absolute top-0 right-0 bottom-0 w-16 pointer-events-none"
                style={{ background: 'linear-gradient(to left, #050505, transparent)' }} />
            </div>

            {/* Scroll hint */}
            <div className="text-center mt-6 flex-shrink-0">
              <span className="text-xs tracking-widest" style={{ color: 'rgba(240,240,240,0.2)', fontFamily: 'Space Grotesk' }}>
                ↓ Scroll to explore →
              </span>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
