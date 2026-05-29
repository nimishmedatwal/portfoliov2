'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dot) dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      // hint GPU compositing for smoother motion
      if (dot) dot.style.willChange = 'transform';
      if (ring) ring.style.willChange = 'transform';
    };

    // Enhanced spring physics: reduced damping (0.2) for snappier response
    const animateRing = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.2;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.2;
      if (ring) {
        ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(animateRing);
    };
    rafRef.current = requestAnimationFrame(animateRing);

    // Pause ring animation during page scroll to reduce RAF work
    let scrollTimeout: number | null = null;
    const onScrollPause = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      if (scrollTimeout) window.clearTimeout(scrollTimeout);
      // Restart after 180ms of no scroll
      scrollTimeout = window.setTimeout(() => {
        rafRef.current = requestAnimationFrame(animateRing);
        scrollTimeout = null;
      }, 180);
    };

    window.addEventListener('scroll', onScrollPause, { passive: true });

    const onEnterLink = () => {
      dot?.classList.add('hovering');
      ring?.classList.add('hovering');
    };
    const onLeaveLink = () => {
      dot?.classList.remove('hovering');
      ring?.classList.remove('hovering');
    };

    const onMouseDown = (e: MouseEvent) => {
      const colors = ['#00fff0', '#9d00ff', '#ffffff', '#00ccff'];
      for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        const angle = (i / 12) * Math.PI * 2;
        const dist = 40 + Math.random() * 40;
        particle.style.left = `${e.clientX}px`;
        particle.style.top = `${e.clientY}px`;
        particle.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        particle.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 600);
      }
    };

    const addListeners = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', onEnterLink);
        el.addEventListener('mouseleave', onLeaveLink);
      });
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onMouseDown);
    addListeners();

    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onMouseDown);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
    </>
  );
}
