'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ASCII_NIMISH = `
 ███╗   ██╗██╗███╗   ███╗██╗███████╗██╗  ██╗
 ████╗  ██║██║████╗ ████║██║██╔════╝██║  ██║
 ██╔██╗ ██║██║██╔████╔██║██║███████╗███████║
 ██║╚██╗██║██║██║╚██╔╝██║██║╚════██║██╔══██║
 ██║ ╚████║██║██║ ╚═╝ ██║██║███████║██║  ██║
 ╚═╝  ╚═══╝╚═╝╚═╝     ╚═╝╚═╝╚══════╝╚═╝  ╚═╝
`.trim();

const COMMANDS: Record<string, string[]> = {
  whoami: [
    ASCII_NIMISH,
    '',
    '  Name    : Nimish Medatwal',
    '  Role    : Software Development Engineer @ Althire AI',
    '  Edu     : B.E. Computer Engineering, Thapar Institute (GPA: 8.31)',
    '  Email   : medatwalnimish@gmail.com',
    '  Phone   : +91 9667044354',
    '',
  ],
  skills: [
    '┌─ LANGUAGES ──────────────────────────────┐',
    '│  TypeScript  JavaScript  Python  C++  SQL │',
    '├─ FRAMEWORKS ─────────────────────────────┤',
    '│  React  Next.js  FastAPI  Node.js  Vite   │',
    '├─ GEN AI ─────────────────────────────────┤',
    '│  LLM Apps  RAG  Prompt Engineering        │',
    '├─ DATABASES ──────────────────────────────┤',
    '│  PostgreSQL  MongoDB  Redis               │',
    '├─ INFRA ──────────────────────────────────┤',
    '│  Docker  Kubernetes  GitHub Actions  CI/CD│',
    '└──────────────────────────────────────────┘',
    '',
  ],
  projects: [
    '╔══════════════════════════════════════════╗',
    '║  01 · Remote Monitoring System           ║',
    '║       Rust + Django + Kafka              ║',
    '║       ↑ 35% reliability improvement      ║',
    '╠══════════════════════════════════════════╣',
    '║  02 · BEML Connect                       ║',
    '║       Offline-to-cloud data transfer     ║',
    '║       Node.js backend + PostgreSQL       ║',
    '╠══════════════════════════════════════════╣',
    '║  03 · AI Interview Engine                ║',
    '║       FastAPI + WebSockets + LLM APIs    ║',
    '║       ↑ 95% compute efficiency           ║',
    '╚══════════════════════════════════════════╝',
    '',
  ],
  contact: [
    '  ┌─────────────────────────────────────┐',
    '  │  📧  medatwalnimish@gmail.com        │',
    '  │  📱  +91 9667044354                 │',
    '  │  🌐  github.com/nimishmedatwal       │',
    '  │  💼  Thapar Institute, India         │',
    '  └─────────────────────────────────────┘',
    '',
    '  Available for: Full-time · Freelance · OSS',
    '',
  ],
  help: [
    '  Available commands:',
    '',
    '  whoami    → About me',
    '  skills    → My technical stack',
    '  projects  → Selected work',
    '  contact   → Get in touch',
    '  clear     → Clear terminal',
    '  exit      → Close terminal',
    '',
  ],
  clear: [],
  exit: [],
};

const BOOT = [
  'NIMISH OS v2025.1.0 — Initializing...',
  'Loading kernel modules...',
  '▶ cursor.sys      [OK]',
  '▶ animation.dll   [OK]',
  '▶ portfolio.app   [OK]',
  '',
  'Type "help" for available commands.',
  '',
];

type Line = { text: string; type: 'output' | 'input' | 'error' | 'boot' };

export default function Terminal({ onClose }: { onClose: () => void }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState('');
  const [booted, setBooted] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i >= BOOT.length) {
        clearInterval(timer);
        setBooted(true);
        return;
      }
      setLines(prev => [...prev, { text: BOOT[i], type: 'boot' }]);
      i++;
    }, 120);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  useEffect(() => {
    if (booted) inputRef.current?.focus();
  }, [booted]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    setLines(prev => [...prev, { text: `nimish@portfolio:~$ ${cmd}`, type: 'input' }]);

    if (trimmed === 'exit') {
      onClose();
      return;
    }
    if (trimmed === 'clear') {
      setLines([]);
      return;
    }
    const output = COMMANDS[trimmed];
    if (output) {
      setLines(prev => [...prev, ...output.map(t => ({ text: t, type: 'output' as const }))]);
    } else if (trimmed) {
      setLines(prev => [
        ...prev,
        { text: `bash: ${trimmed}: command not found. Type "help" for commands.`, type: 'error' },
        { text: '', type: 'output' },
      ]);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
    if (e.key === 'Escape') onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-12"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        className="relative w-full max-w-3xl rounded-sm overflow-hidden scanlines"
        style={{
          background: '#020a02',
          border: '1px solid rgba(0,255,240,0.3)',
          boxShadow: '0 0 60px rgba(0,255,240,0.15), 0 0 120px rgba(0,255,240,0.05)',
          height: '520px',
          fontFamily: 'JetBrains Mono, monospace',
        }}
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={() => inputRef.current?.focus()}
      >
        {/* Title bar */}
        <div
          className="flex items-center justify-between px-4 py-2.5"
          style={{ background: 'rgba(0,255,240,0.05)', borderBottom: '1px solid rgba(0,255,240,0.1)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#ffbd2e' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
          </div>
          <span className="text-xs tracking-widest" style={{ color: 'rgba(0,255,240,0.5)' }}>
            nimish@portfolio: ~
          </span>
          <button
            onClick={onClose}
            className="text-xs px-2 py-0.5 rounded"
            style={{ color: 'rgba(0,255,240,0.4)', background: 'rgba(0,255,240,0.05)' }}
            data-hover
          >
            ESC
          </button>
        </div>

        {/* Terminal body */}
        <div
          className="relative overflow-y-auto p-4 no-scrollbar"
          style={{ height: 'calc(100% - 40px)', zIndex: 2 }}
        >
          {lines.map((line, i) => (
            <div
              key={i}
              className="text-xs leading-5 whitespace-pre"
              style={{
                color: line.type === 'input'
                  ? '#f0f0f0'
                  : line.type === 'error'
                  ? '#ff4444'
                  : line.type === 'boot'
                  ? 'rgba(0,255,240,0.6)'
                  : '#00fff0',
                textShadow: line.type === 'output' || line.type === 'boot' ? '0 0 8px rgba(0,255,240,0.4)' : 'none',
              }}
            >
              {line.text}
            </div>
          ))}

          {/* Input line */}
          {booted && (
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs" style={{ color: 'rgba(0,255,240,0.6)' }}>
                nimish@portfolio:~$
              </span>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                className="flex-1 bg-transparent text-xs outline-none"
                style={{ color: '#f0f0f0', caretColor: '#00fff0', fontFamily: 'JetBrains Mono, monospace' }}
                spellCheck={false}
                autoComplete="off"
              />
              <motion.span
                className="w-2 h-4 inline-block"
                style={{ background: '#00fff0' }}
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </motion.div>
    </motion.div>
  );
}
