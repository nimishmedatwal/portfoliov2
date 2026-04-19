'use client';

import { motion } from 'framer-motion';

const certifications = [
  {
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft · Credly',
    date: '2024',
    color: '#00a4ef',
    credentialUrl: 'https://www.credly.com/badges/4dc2c9a0-477f-4bae-a38d-54549196fdba',
    skills: ['Azure', 'Cloud Computing', 'IaaS', 'PaaS', 'SaaS'],
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M11.5 0L1 4.5v15L11.5 24 22 19.5v-15L11.5 0zm0 2.18l8.5 3.82v13L11.5 22 3 19V6l8.5-3.82zM7.12 8l4.38 8.03L15.88 8h-2.5l-1.88 3.44L9.62 8H7.12z"/>
      </svg>
    ),
  },
  {
    title: 'Associate Data Scientist with Python',
    issuer: 'DataCamp · 90 Hours',
    date: '2024',
    color: '#03ef62',
    credentialUrl: 'https://www.datacamp.com/statement-of-accomplishment/track/2a2802e5a8400d4ccd5f3039ec8356e9d19b1fe9',
    skills: ['Python', 'Pandas', 'scikit-learn', 'Data Viz', 'ML'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M3 3v18h18"/>
        <path d="M7 16l4-5 4 3 4-6"/>
        <circle cx="7" cy="16" r="1.2" fill="currentColor" stroke="none"/>
        <circle cx="11" cy="11" r="1.2" fill="currentColor" stroke="none"/>
        <circle cx="15" cy="14" r="1.2" fill="currentColor" stroke="none"/>
        <circle cx="19" cy="8" r="1.2" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    title: 'Claude Code in Action',
    issuer: 'Anthropic · Skilljar',
    date: '2025',
    color: '#cc785c',
    credentialUrl: 'http://verify.skilljar.com/c/w5d8yzessior',
    skills: ['Claude Code', 'AI Agents', 'CLI', 'Agentic Workflows'],
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
      </svg>
    ),
  },
  {
    title: 'Introduction to Claude',
    issuer: 'Anthropic · Skilljar',
    date: '2025',
    color: '#cc785c',
    credentialUrl: 'http://verify.skilljar.com/c/udryn7i238hx',
    skills: ['Prompt Engineering', 'LLMs', 'Claude API', 'AI Safety'],
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
    ),
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-16 md:py-24 px-4 md:px-6">

      <div className="max-w-6xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-3" style={{ color: '#9d00ff', fontFamily: 'JetBrains Mono, monospace' }}>
            06 / Certifications
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: '#f0f0f0' }}>
            Credentials
          </h2>
          <p className="mt-3 text-sm" style={{ color: 'rgba(240,240,240,0.4)' }}>
            Verified learning across AI, cloud, and full-stack development
          </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {certifications.map((cert, i) => (
          <motion.div
            key={i}
            className="relative group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div
              className="relative h-full rounded-sm overflow-hidden p-6 flex flex-col gap-4 transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${cert.color}1a`,
              }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-px transition-all duration-300 group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)`, opacity: 0.5 }}
              />

              {/* Icon + date row */}
              <div className="flex items-start justify-between">
                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0"
                  style={{ background: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}22` }}
                >
                  {cert.icon}
                </div>
                <span
                  className="text-xs tracking-widest px-2 py-0.5 rounded-sm"
                  style={{
                    background: `${cert.color}10`,
                    border: `1px solid ${cert.color}22`,
                    color: cert.color,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                >
                  {cert.date}
                </span>
              </div>

              {/* Title + issuer */}
              <div className="flex-1">
                <h3 className="text-base font-bold mb-1 leading-snug" style={{ color: '#f0f0f0', fontFamily: 'Space Grotesk' }}>
                  {cert.title}
                </h3>
                <p className="text-xs" style={{ color: 'rgba(240,240,240,0.4)', fontFamily: 'JetBrains Mono, monospace' }}>
                  {cert.issuer}
                </p>
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map(s => (
                  <span
                    key={s}
                    className="px-2 py-0.5 text-xs rounded-sm"
                    style={{
                      background: `${cert.color}0d`,
                      border: `1px solid ${cert.color}1a`,
                      color: 'rgba(240,240,240,0.5)',
                      fontFamily: 'JetBrains Mono, monospace',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Verify link */}
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase opacity-60 group-hover:opacity-100 transition-opacity duration-200"
                style={{ color: cert.color, fontFamily: 'JetBrains Mono, monospace' }}
                data-hover
              >
                Verify Credential ↗
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
