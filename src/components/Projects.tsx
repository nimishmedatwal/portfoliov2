'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    title: 'Remote Monitoring System',
    subtitle: 'Distributed Observability Platform',
    description: 'Real-time server monitoring system using Dockerized Rust + Django services with Apache Kafka. Implements automatic load balancing, historical analytics, and failover strategies.',
    tech: ['Rust', 'Django', 'Apache Kafka', 'PostgreSQL', 'Docker', 'OpenTelemetry'],
    metrics: { value: '35%', label: 'Reliability Improvement' },
    gradient: 'linear-gradient(135deg, rgba(0,255,240,0.15) 0%, rgba(0,0,0,0) 100%)',
    accentColor: '#00fff0',
    links: {
      github: 'https://github.com/nimishmedatwal/ServerScope',
      live: 'https://devfolio.co/projects/server-scope-6b31',
      liveLabel: 'Devfolio →',
    },
    category: 'Systems',
  },
  {
    title: 'BEML Connect',
    subtitle: 'Offline-to-Cloud Sync Engine',
    description: 'Secure offline-to-cloud data transfer system for heavy machinery. Automated data ingestion pipelines with containerized Node.js backend and cloud workflows.',
    tech: ['Node.js', 'PostgreSQL', 'Docker', 'REST APIs', 'Cloud Workflows'],
    metrics: { value: '99.9%', label: 'Sync Reliability' },
    gradient: 'linear-gradient(135deg, rgba(157,0,255,0.15) 0%, rgba(0,0,0,0) 100%)',
    accentColor: '#9d00ff',
    links: {
      github: 'https://github.com/nimishmedatwal/Makeathon-Submisson',
      live: null,
      liveLabel: null,
    },
    category: 'Backend',
  },
  {
    title: 'AI Interview Engine',
    subtitle: 'Conversational AI Platform @ Althire AI',
    description: 'LLM-powered interview platform with real-time voice interviews via WebRTC (LiveKit), FSM-based conversational architecture, STT/TTS integration, and adaptive questioning.',
    tech: ['Python', 'FastAPI', 'LiveKit', 'WebRTC', 'LLM APIs', 'OpenTelemetry'],
    metrics: { value: '95%', label: 'Compute Efficiency' },
    gradient: 'linear-gradient(135deg, rgba(255,107,53,0.15) 0%, rgba(0,0,0,0) 100%)',
    accentColor: '#ff6b35',
    links: {
      github: null,
      live: null,
      liveLabel: null,
    },
    category: 'AI/ML',
  },
  {
    title: 'Zulip Contributions',
    subtitle: 'Open Source · Team Chat Platform',
    description: 'Sustained open source contribution to Zulip — a large-scale production codebase. 20+ merged PRs spanning frontend architecture, accessibility, onboarding flows, and bug fixes.',
    tech: ['Python', 'Django', 'TypeScript', 'React', 'PostgreSQL', 'Puppeteer'],
    metrics: { value: '20+', label: 'PRs Merged' },
    gradient: 'linear-gradient(135deg, rgba(0,204,255,0.15) 0%, rgba(0,0,0,0) 100%)',
    accentColor: '#00ccff',
    links: {
      github: 'https://github.com/zulip/zulip/pulls?q=is%3Apr+is%3Aclosed+author%3Animishmedatwal',
      live: 'https://zulip.com',
      liveLabel: 'zulip.com →',
    },
    category: 'Open Source',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (flipped) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setRotation({ x: -dy * 8, y: dx * 8 });
  };

  const onMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.div
      className="relative"
      style={{ perspective: '1000px', minHeight: '420px', height: 'auto' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.5,
        ease: [0.23, 1, 0.32, 1],
        delay: index * 0.08,
      }}
    >
      <motion.div
        ref={cardRef}
        className="relative w-full"
        style={{
          transformStyle: 'preserve-3d',
          rotateX: rotation.x,
          rotateY: flipped ? 180 : rotation.y,
          transition: flipped ? 'transform 0.6s ease' : 'transform 0.1s ease',
          minHeight: '420px',
        }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onMouseEnter={() => setHovered(true)}
        onClick={() => setFlipped(!flipped)}
        data-hover
        animate={{
          scale: hovered && !flipped ? 1.02 : 1,
        }}
        transition={{
          duration: 0.2,
          ease: [0.23, 1, 0.32, 1],
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-sm overflow-hidden transition-all duration-300 ease-out"
          style={{
            backfaceVisibility: 'hidden',
            background: project.gradient,
            border: hovered ? `1px solid ${project.accentColor}` : `1px solid ${project.accentColor}22`,
            boxShadow: hovered
              ? `0 0 20px ${project.accentColor}30, inset 0 0 20px ${project.accentColor}08`
              : `0 0 0px transparent`,
            padding: '1.75rem',
          }}
        >
          {/* Spotlight */}
          <div
            className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${project.accentColor}08, transparent 60%)`,
            }}
          />

          {/* Top */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <div
                className="text-xs tracking-widest uppercase mb-2 px-2 py-0.5 rounded-full inline-block"
                style={{
                  background: `${project.accentColor}15`,
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}33`,
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                {project.category}
              </div>
              <h3
                className="text-xl font-bold leading-tight"
                style={{ color: '#f0f0f0', fontFamily: 'Space Grotesk' }}
              >
                {project.title}
              </h3>
              <p className="text-xs mt-1" style={{ color: 'rgba(240,240,240,0.4)' }}>
                {project.subtitle}
              </p>
            </div>
            <div className="text-right flex-shrink-0 ml-4">
              <div
                className="text-2xl font-bold"
                style={{ color: project.accentColor, fontFamily: 'Space Grotesk', textShadow: `0 0 15px ${project.accentColor}66` }}
              >
                {project.metrics.value}
              </div>
              <div className="text-xs" style={{ color: 'rgba(240,240,240,0.4)' }}>
                {project.metrics.label}
              </div>
            </div>
          </div>

          <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(240,240,240,0.5)' }}>
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map(t => (
              <span
                key={t}
                className="px-2 py-0.5 text-xs rounded-sm"
                style={{
                  background: `${project.accentColor}10`,
                  border: `1px solid ${project.accentColor}22`,
                  color: 'rgba(240,240,240,0.5)',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="text-xs" style={{ color: 'rgba(240,240,240,0.3)', alignSelf: 'center' }}>
                +{project.tech.length - 4} more
              </span>
            )}
          </div>

          {/* Flip hint */}
          <div
            className="absolute bottom-4 right-4 text-xs tracking-widest"
            style={{ color: 'rgba(240,240,240,0.2)', fontFamily: 'JetBrains Mono, monospace' }}
          >
            click to flip →
          </div>

          {/* Top accent line */}
          <div
            className="absolute top-0 left-0 right-0 h-px transition-all duration-300"
            style={{
              background: hovered
                ? `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)`
                : `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)`,
              boxShadow: hovered ? `0 0 10px ${project.accentColor}` : 'none',
            }}
          />
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 ease-out"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: '#050505',
            border: hovered ? `1px solid ${project.accentColor}66` : `1px solid ${project.accentColor}44`,
            boxShadow: hovered
              ? `0 0 20px ${project.accentColor}30, inset 0 0 20px ${project.accentColor}08`
              : `0 0 0px transparent`,
            padding: '1.75rem',
          }}
        >
          <div>
            <h3
              className="text-xl font-bold mb-4"
              style={{ color: project.accentColor, fontFamily: 'Space Grotesk', textShadow: `0 0 20px ${project.accentColor}66` }}
            >
              {project.title}
            </h3>

            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(240,240,240,0.6)' }}>
              {project.description}
            </p>

            <div>
              <p className="text-xs tracking-widest uppercase mb-3" style={{ color: 'rgba(240,240,240,0.3)', fontFamily: 'Space Grotesk' }}>
                Full Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span
                    key={t}
                    className="px-2 py-1 text-xs rounded-sm"
                    style={{
                      background: `${project.accentColor}15`,
                      border: `1px solid ${project.accentColor}33`,
                      color: project.accentColor,
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-3 mt-4">
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 text-center text-sm font-semibold tracking-widest uppercase rounded-sm active:scale-[0.97] transition-transform duration-160 ease-out"
                style={{
                  background: `${project.accentColor}15`,
                  border: `1px solid ${project.accentColor}33`,
                  color: project.accentColor,
                  fontFamily: 'Space Grotesk',
                }}
                data-hover
                onClick={e => e.stopPropagation()}
              >
                GitHub ↗
              </a>
            ) : (
              <div
                className="flex-1 py-2 text-center text-sm tracking-widest uppercase rounded-sm"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  color: 'rgba(240,240,240,0.2)',
                  fontFamily: 'Space Grotesk',
                }}
              >
                Private
              </div>
            )}
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 text-center text-sm font-semibold tracking-widest uppercase rounded-sm active:scale-[0.97] transition-transform duration-160 ease-out"
                style={{
                  background: project.accentColor,
                  color: '#050505',
                  fontFamily: 'Space Grotesk',
                }}
                data-hover
                onClick={e => e.stopPropagation()}
              >
                {project.links.liveLabel ?? 'Live →'}
              </a>
            ) : null}
          </div>

          <div
            className="absolute bottom-4 right-4 text-xs tracking-widest"
            style={{ color: 'rgba(240,240,240,0.2)', fontFamily: 'JetBrains Mono, monospace' }}
          >
            ← click to flip back
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-16 md:py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#00fff0', fontFamily: 'JetBrains Mono, monospace' }}>
            04 / Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: '#f0f0f0' }}>
            Selected Work
          </h2>
          <p className="mt-3 text-sm" style={{ color: 'rgba(240,240,240,0.4)' }}>
            Click any card to flip and reveal full details
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
