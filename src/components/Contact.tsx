'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let t = 0;
    let raf: number;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      t += 0.0025;
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const bands = [
        { color: [0, 255, 240],   yOff: 0.25, amp: 0.12, freq: 0.7,  opacity: 0.14 },
        { color: [157, 0, 255],   yOff: 0.55, amp: 0.10, freq: 1.1,  opacity: 0.12 },
        { color: [0, 180, 255],   yOff: 0.70, amp: 0.07, freq: 0.5,  opacity: 0.10 },
        { color: [255, 0, 200],   yOff: 0.40, amp: 0.06, freq: 1.5,  opacity: 0.07 },
      ];

      bands.forEach(({ color, yOff, amp, freq, opacity }) => {
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 3) {
          const y =
            H * yOff +
            Math.sin(x * 0.003 * freq + t)           * H * amp +
            Math.sin(x * 0.0015 * freq - t * 0.8)    * H * amp * 0.6 +
            Math.cos(x * 0.006  * freq + t * 1.3)    * H * amp * 0.3;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0,   `rgba(${color},0)`);
        grad.addColorStop(0.4, `rgba(${color},${opacity})`);
        grad.addColorStop(0.7, `rgba(${color},${opacity * 0.6})`);
        grad.addColorStop(1,   `rgba(${color},0)`);
        ctx.fillStyle = grad;
        ctx.fill();
      });
    };
    draw();

    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

const socials = [
  {
    label: 'GitHub',
    handle: '@nimishmedatwal',
    href: 'https://github.com/nimishmedatwal',
    color: '#f0f0f0',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    handle: 'Nimish Medatwal',
    href: 'https://www.linkedin.com/in/nimishmedatwal/',
    color: '#00ccff',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Email',
    handle: 'medatwalnimish@gmail.com',
    href: 'mailto:medatwalnimish@gmail.com',
    color: '#00fff0',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    label: 'Phone',
    handle: '+91 9667044354',
    href: 'tel:+919667044354',
    color: '#9d00ff',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.13 6.13l1.27-.78a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
  },
];

function StatusDot() {
  return (
    <span className="relative inline-flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
          style={{ background: '#00fff0' }}
        />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ background: '#00fff0' }} />
      </span>
      <span className="text-xs tracking-widest" style={{ color: '#00fff0', fontFamily: 'JetBrains Mono, monospace' }}>
        Available for opportunities
      </span>
    </span>
  );
}

export default function Contact() {
  const [form, setForm]           = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  const fireParticles = () => {
    const colors = ['#00fff0', '#9d00ff', '#ffffff', '#00ccff', '#ffd700'];
    for (let i = 0; i < 50; i++) {
      const p = document.createElement('div');
      p.className = 'cursor-particle';
      p.style.left = `${window.innerWidth / 2}px`;
      p.style.top  = `${window.innerHeight / 2}px`;
      const angle = (i / 50) * Math.PI * 2;
      const dist  = 80 + Math.random() * 160;
      p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.width  = `${4 + Math.random() * 7}px`;
      p.style.height = p.style.width;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 700);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      setSubmitted(true);
      fireParticles();
    } catch {
      setError('Something went wrong. Email me directly at medatwalnimish@gmail.com');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-16 md:py-24 px-4 md:px-6 overflow-hidden min-h-screen">
      <AuroraBackground />


      <div className="relative z-10 w-full max-w-6xl mx-auto pt-20 md:pt-16">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: '#00fff0', fontFamily: 'JetBrains Mono, monospace' }}>
            07 / Contact
          </p>
          <h2 className="text-5xl md:text-6xl font-bold mb-5" style={{ color: '#f0f0f0' }}>
            Let&apos;s Build Something
            <br />
            <span style={{ color: '#00fff0', textShadow: '0 0 40px rgba(0,255,240,0.4)' }}>
              Remarkable
            </span>
          </h2>
          <div className="flex justify-center mt-4">
            <StatusDot />
          </div>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Left panel — info + socials */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Blurb */}
            <div
              className="p-6 rounded-sm"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(0,255,240,0.1)',
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px rounded-t-sm"
                style={{ background: 'linear-gradient(90deg, #00fff0, transparent)' }}
              />
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(240,240,240,0.6)' }}>
                I&apos;m always open to discussing new projects, interesting problems,
                or just having a good conversation about tech.
              </p>
              <p className="text-sm leading-relaxed mt-3" style={{ color: 'rgba(240,240,240,0.4)' }}>
                Response time: <span style={{ color: '#00fff0' }}>typically within 24h</span>
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-3">
              {socials.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-sm group transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  whileHover={{
                    background: `rgba(${s.color === '#00fff0' ? '0,255,240' : s.color === '#9d00ff' ? '157,0,255' : s.color === '#00ccff' ? '0,204,255' : '240,240,240'},0.06)`,
                    borderColor: s.color + '44',
                    x: 4,
                  }}
                  data-hover
                >
                  {/* Icon */}
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-sm flex items-center justify-center"
                    style={{ background: s.color + '15', color: s.color }}
                  >
                    {s.icon}
                  </div>
                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs tracking-widest uppercase mb-0.5"
                      style={{ color: 'rgba(240,240,240,0.35)', fontFamily: 'Space Grotesk' }}>
                      {s.label}
                    </div>
                    <div className="text-sm font-medium truncate" style={{ color: s.color }}>
                      {s.handle}
                    </div>
                  </div>
                  {/* Arrow */}
                  <svg
                    className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                    style={{ color: s.color }}
                    fill="none" stroke="currentColor" strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7v10"/>
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right panel — form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div
              className="relative p-8 rounded-sm"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(10px)',
              }}
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8">
                <div className="absolute top-0 left-0 w-full h-px" style={{ background: '#00fff0' }} />
                <div className="absolute top-0 left-0 h-full w-px" style={{ background: '#00fff0' }} />
              </div>
              <div className="absolute top-0 right-0 w-8 h-8">
                <div className="absolute top-0 right-0 w-full h-px" style={{ background: '#9d00ff' }} />
                <div className="absolute top-0 right-0 h-full w-px" style={{ background: '#9d00ff' }} />
              </div>
              <div className="absolute bottom-0 left-0 w-8 h-8">
                <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: '#9d00ff' }} />
                <div className="absolute bottom-0 left-0 h-full w-px" style={{ background: '#9d00ff' }} />
              </div>
              <div className="absolute bottom-0 right-0 w-8 h-8">
                <div className="absolute bottom-0 right-0 w-full h-px" style={{ background: '#00fff0' }} />
                <div className="absolute bottom-0 right-0 h-full w-px" style={{ background: '#00fff0' }} />
              </div>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase mb-2"
                          style={{ color: 'rgba(240,240,240,0.35)', fontFamily: 'Space Grotesk' }}>
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          className="neon-input w-full px-4 py-3 text-sm rounded-sm"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-[0.2em] uppercase mb-2"
                          style={{ color: 'rgba(240,240,240,0.35)', fontFamily: 'Space Grotesk' }}>
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                          className="neon-input w-full px-4 py-3 text-sm rounded-sm"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs tracking-[0.2em] uppercase mb-2"
                        style={{ color: 'rgba(240,240,240,0.35)', fontFamily: 'Space Grotesk' }}>
                        Message
                      </label>
                      <textarea
                        required
                        rows={6}
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        className="neon-input w-full px-4 py-3 text-sm rounded-sm resize-none"
                        placeholder="Tell me about your project, idea, or opportunity..."
                      />
                    </div>

                    {error && (
                      <p className="text-xs" style={{ color: '#ff4444', fontFamily: 'JetBrains Mono, monospace' }}>
                        {error}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={loading}
                      className="relative w-full py-4 text-sm font-bold tracking-[0.2em] uppercase overflow-hidden rounded-sm"
                      style={{
                        background: loading ? 'transparent' : 'linear-gradient(135deg, #00fff0 0%, #9d00ff 100%)',
                        color: loading ? '#00fff0' : '#050505',
                        border: loading ? '1px solid rgba(0,255,240,0.3)' : 'none',
                      }}
                      whileHover={!loading ? { scale: 1.01 } : {}}
                      whileTap={!loading ? { scale: 0.99 } : {}}
                      data-hover
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-3"
                          style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="inline-block w-4 h-4 border-2 border-t-transparent rounded-full"
                            style={{ borderColor: '#00fff0', borderTopColor: 'transparent' }}
                          />
                          Transmitting...
                        </span>
                      ) : (
                        <span className="relative z-10 flex items-center justify-center gap-2">
                          Send Message
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
                          </svg>
                        </span>
                      )}
                    </motion.button>

                    <p className="text-center text-xs" style={{ color: 'rgba(240,240,240,0.2)', fontFamily: 'JetBrains Mono, monospace' }}>
                      Powered by Resend · No spam, ever
                    </p>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="text-center py-12"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                      style={{ background: 'rgba(0,255,240,0.1)', border: '1px solid rgba(0,255,240,0.3)' }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    >
                      <svg className="w-8 h-8" fill="none" stroke="#00fff0" strokeWidth="2.5" viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </motion.div>
                    <h3 className="text-3xl font-bold mb-3"
                      style={{ color: '#00fff0', fontFamily: 'Space Grotesk', textShadow: '0 0 30px rgba(0,255,240,0.5)' }}>
                      Message Sent!
                    </h3>
                    <p className="text-sm" style={{ color: 'rgba(240,240,240,0.5)' }}>
                      Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
