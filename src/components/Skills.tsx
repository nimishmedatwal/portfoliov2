'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

type Node = {
  id: string;
  label: string;
  category: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  connections: string[];
};

const skillData: Omit<Node, 'x' | 'y' | 'vx' | 'vy'>[] = [
  { id: 'ts',      label: 'TypeScript',     category: 'lang',      connections: ['react', 'nextjs', 'node'] },
  { id: 'js',      label: 'JavaScript',     category: 'lang',      connections: ['react', 'node', 'vite'] },
  { id: 'py',      label: 'Python',         category: 'lang',      connections: ['fastapi', 'llm', 'rag'] },
  { id: 'cpp',     label: 'C++',            category: 'lang',      connections: ['systems'] },
  { id: 'sql',     label: 'SQL',            category: 'lang',      connections: ['postgres', 'mongodb'] },
  { id: 'react',   label: 'React',          category: 'framework', connections: ['nextjs', 'vite', 'ts'] },
  { id: 'nextjs',  label: 'Next.js',        category: 'framework', connections: ['react', 'ts'] },
  { id: 'node',    label: 'Node.js',        category: 'framework', connections: ['fastapi', 'rest'] },
  { id: 'fastapi', label: 'FastAPI',        category: 'framework', connections: ['py', 'rest'] },
  { id: 'vite',    label: 'Vite',           category: 'framework', connections: ['react', 'js'] },
  { id: 'llm',     label: 'LLM Apps',       category: 'ai',        connections: ['rag', 'prompt', 'py'] },
  { id: 'rag',     label: 'RAG',            category: 'ai',        connections: ['llm', 'postgres'] },
  { id: 'prompt',  label: 'Prompt Eng.',    category: 'ai',        connections: ['llm'] },
  { id: 'postgres',label: 'PostgreSQL',     category: 'db',        connections: ['sql', 'redis'] },
  { id: 'mongodb', label: 'MongoDB',        category: 'db',        connections: ['sql'] },
  { id: 'redis',   label: 'Redis',          category: 'db',        connections: ['postgres'] },
  { id: 'docker',  label: 'Docker',         category: 'infra',     connections: ['k8s', 'cicd'] },
  { id: 'k8s',     label: 'Kubernetes',     category: 'infra',     connections: ['docker', 'cicd'] },
  { id: 'cicd',    label: 'CI/CD',          category: 'infra',     connections: ['docker', 'k8s'] },
  { id: 'rest',    label: 'REST APIs',      category: 'backend',   connections: ['node', 'fastapi', 'jwt'] },
  { id: 'ws',      label: 'WebSockets',     category: 'backend',   connections: ['rest', 'node'] },
  { id: 'jwt',     label: 'JWT Auth',       category: 'backend',   connections: ['rest'] },
  { id: 'systems', label: 'Distributed',    category: 'systems',   connections: ['cpp', 'otel'] },
  { id: 'otel',    label: 'OpenTelemetry',  category: 'systems',   connections: ['systems'] },
];

const categoryColors: Record<string, string> = {
  lang:      '#00fff0',
  framework: '#9d00ff',
  ai:        '#ff6b35',
  db:        '#00ccff',
  infra:     '#ffd700',
  backend:   '#ff69b4',
  systems:   '#7fff7f',
};

const CATEGORY_LABELS: Record<string, string> = {
  lang:      'Languages',
  framework: 'Frameworks',
  ai:        'Gen AI',
  db:        'Databases',
  infra:     'Infrastructure',
  backend:   'Backend',
  systems:   'Systems',
};

function initNodes(W: number, H: number): Node[] {
  const cx = W / 2;
  const cy = H / 2;
  const count = skillData.length;
  return skillData.map((s, i) => {
    // Spread evenly on a circle with some jitter so repulsion can work
    const angle = (i / count) * Math.PI * 2;
    const r = Math.min(W, H) * 0.35;
    return {
      ...s,
      x: cx + Math.cos(angle) * r + (Math.random() - 0.5) * 40,
      y: cy + Math.sin(angle) * r + (Math.random() - 0.5) * 40,
      vx: 0,
      vy: 0,
    };
  });
}

export default function Skills() {
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const nodesRef     = useRef<Node[]>([]);
  const hoveredRef   = useRef<string | null>(null);
  const rafRef       = useRef<number>(0);
  const sizeRef      = useRef({ W: 0, H: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const [tooltip, setTooltip] = useState<{ x: number; y: number; node: Node } | null>(null);

  useEffect(() => {
    const canvas    = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const setSize = () => {
      const W = container.clientWidth;
      const H = container.clientHeight;
      canvas.width  = W;
      canvas.height = H;
      sizeRef.current = { W, H };
      // Re-init nodes whenever the canvas is first given real dimensions
      if (nodesRef.current.length === 0 || W !== sizeRef.current.W) {
        nodesRef.current = initNodes(W, H);
      }
    };

    // Use ResizeObserver so we catch the real size after layout
    const ro = new ResizeObserver(() => setSize());
    ro.observe(container);
    setSize(); // also call immediately

    const ctx = canvas.getContext('2d')!;

    // ── Physics constants ──────────────────────────────────────────────
    const REPULSION    = 4500;   // node-to-node repulsion strength
    const SPRING_LEN   = 120;    // rest length of connected edges
    const SPRING_K     = 0.04;   // spring stiffness
    const CENTER_K     = 0.002;  // weak gravity toward canvas centre
    const DAMPING      = 0.88;   // velocity damping per frame
    const BORDER_PAD   = 60;     // keep nodes this far from edges

    const tick = () => {
      const { W, H } = sizeRef.current;
      const nodes = nodesRef.current;
      const cx = W / 2;
      const cy = H / 2;

      // Reset forces
      nodes.forEach(n => { n.vx *= DAMPING; n.vy *= DAMPING; });

      // Repulsion between every pair
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.max(Math.hypot(dx, dy), 1);
          const force = REPULSION / (dist * dist);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          a.vx -= fx; a.vy -= fy;
          b.vx += fx; b.vy += fy;
        }
      }

      // Spring attraction along edges
      nodes.forEach(n => {
        n.connections.forEach(cid => {
          const target = nodes.find(t => t.id === cid);
          if (!target) return;
          const dx = target.x - n.x;
          const dy = target.y - n.y;
          const dist = Math.max(Math.hypot(dx, dy), 1);
          const stretch = dist - SPRING_LEN;
          const force = stretch * SPRING_K;
          n.vx += (dx / dist) * force;
          n.vy += (dy / dist) * force;
        });
      });

      // Weak centre gravity
      nodes.forEach(n => {
        n.vx += (cx - n.x) * CENTER_K;
        n.vy += (cy - n.y) * CENTER_K;
      });

      // Integrate + clamp to canvas
      nodes.forEach(n => {
        n.x = Math.max(BORDER_PAD, Math.min(W - BORDER_PAD, n.x + n.vx));
        n.y = Math.max(BORDER_PAD, Math.min(H - BORDER_PAD, n.y + n.vy));
      });
    };

    const draw = () => {
      const { W, H } = sizeRef.current;
      if (W === 0 || H === 0) { rafRef.current = requestAnimationFrame(draw); return; }

      tick();

      ctx.clearRect(0, 0, W, H);

      const nodes   = nodesRef.current;
      const hovered = hoveredRef.current;

      // ── Edges ────────────────────────────────────────────────────────
      // Track which pairs we've already drawn
      const drawn = new Set<string>();
      nodes.forEach(n => {
        n.connections.forEach(cid => {
          const key = [n.id, cid].sort().join('|');
          if (drawn.has(key)) return;
          drawn.add(key);

          const target = nodes.find(t => t.id === cid);
          if (!target) return;

          const isMyEdge   = hovered === n.id || hovered === target.id;
          const isRelated  = hovered && (n.id === hovered || target.id === hovered);

          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(target.x, target.y);

          if (!hovered) {
            const grad = ctx.createLinearGradient(n.x, n.y, target.x, target.y);
            grad.addColorStop(0, categoryColors[n.category]      + '55');
            grad.addColorStop(1, categoryColors[target.category] + '55');
            ctx.strokeStyle = grad;
            ctx.lineWidth   = 0.8;
          } else if (isRelated) {
            const grad = ctx.createLinearGradient(n.x, n.y, target.x, target.y);
            grad.addColorStop(0, categoryColors[n.category]      + 'cc');
            grad.addColorStop(1, categoryColors[target.category] + 'cc');
            ctx.strokeStyle = grad;
            ctx.lineWidth   = 1.5;
          } else {
            ctx.strokeStyle = 'rgba(255,255,255,0.05)';
            ctx.lineWidth   = 0.5;
          }
          ctx.stroke();
        });
      });

      // ── Nodes ────────────────────────────────────────────────────────
      nodes.forEach(n => {
        const color       = categoryColors[n.category];
        const isHov       = n.id === hovered;
        const isConnected = hovered ? n.connections.includes(hovered) || nodes.find(h => h.id === hovered)?.connections.includes(n.id) : false;
        const isDimmed    = hovered && !isHov && !isConnected;
        const radius      = isHov ? 11 : 7;

        ctx.save();
        ctx.globalAlpha = isDimmed ? 0.15 : 1;

        // Outer glow
        ctx.shadowBlur  = isHov ? 30 : 12;
        ctx.shadowColor = color;

        // Node circle
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle   = isHov ? color : color + 'bb';
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth   = isHov ? 2 : 1;
        ctx.stroke();

        // Label
        ctx.shadowBlur  = isHov ? 8 : 0;
        ctx.shadowColor = color;
        ctx.font        = `${isHov ? 600 : 400} ${isHov ? 12 : 10}px 'Space Grotesk', sans-serif`;
        ctx.fillStyle   = isHov ? '#ffffff' : color + 'dd';
        ctx.textAlign   = 'center';
        ctx.fillText(n.label, n.x, n.y + radius + 13);

        ctx.restore();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    // ── Mouse interaction ─────────────────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const hit = nodesRef.current.find(n => Math.hypot(n.x - mx, n.y - my) < 18);
      hoveredRef.current = hit?.id ?? null;
      setTooltip(hit ? { x: hit.x, y: hit.y, node: hit } : null);
    };
    const onMouseLeave = () => { hoveredRef.current = null; setTooltip(null); };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <section id="skills" className="relative py-16 md:py-24 px-4 md:px-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-3"
            style={{ color: '#00fff0', fontFamily: 'JetBrains Mono, monospace' }}>
            02 / Skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: '#f0f0f0' }}>
            Skill Constellation
          </h2>
          <p className="mt-3 text-sm" style={{ color: 'rgba(240,240,240,0.4)' }}>
            Hover nodes to explore connections · Force-directed graph
          </p>
        </motion.div>
      </div>

      {/* Legend */}
      <div className="max-w-6xl mx-auto mb-6 flex flex-wrap gap-4">
        {Object.entries(categoryColors).map(([cat, color]) => (
          <div key={cat} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
            <span className="text-xs tracking-wider"
              style={{ color: 'rgba(240,240,240,0.5)', fontFamily: 'Space Grotesk' }}>
              {CATEGORY_LABELS[cat]}
            </span>
          </div>
        ))}
      </div>

      {/* Canvas container */}
      <div
        ref={containerRef}
        className="relative max-w-6xl mx-auto rounded-sm overflow-hidden"
        style={{
          height: 'clamp(320px, 60vw, 540px)',
          border: '1px solid rgba(255,255,255,0.07)',
          background: 'rgba(255,255,255,0.01)',
        }}
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {/* Tooltip */}
        {tooltip && (
          <div
            className="absolute pointer-events-none px-3 py-2 text-xs rounded-sm z-10"
            style={{
              left: Math.min(tooltip.x + 18, (sizeRef.current.W || 800) - 160),
              top:  Math.max(tooltip.y - 40, 8),
              background: 'rgba(5,5,5,0.92)',
              border: `1px solid ${categoryColors[tooltip.node.category]}55`,
              color: categoryColors[tooltip.node.category],
              fontFamily: 'JetBrains Mono, monospace',
              boxShadow: `0 0 20px ${categoryColors[tooltip.node.category]}22`,
              whiteSpace: 'nowrap',
            }}
          >
            <div className="font-semibold">{tooltip.node.label}</div>
            <div className="mt-0.5" style={{ color: 'rgba(240,240,240,0.4)' }}>
              {CATEGORY_LABELS[tooltip.node.category]} · {tooltip.node.connections.length} connections
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
