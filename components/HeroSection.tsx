'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface StatPill {
  number: string;
  suffix: string;
  label: string;
  isText?: boolean;
}

const STAT_PILLS: StatPill[] = [
  { number: '88', suffix: '%', label: 'orgs adopted AI' },
  { number: '285.9', suffix: 'B', label: 'US AI investment', isText: false },
  { number: '80', suffix: '%', label: 'students use AI' },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!start) return;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target * 10) / 10);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, start]);

  return count;
}

function AnimatedStatPill({ pill, index }: { pill: StatPill; index: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 600 + index * 150);
    return () => clearTimeout(t);
  }, [index]);

  const targetNum = parseFloat(pill.number);
  const isDecimal = pill.number.includes('.');
  const count = useCountUp(targetNum, 1800, visible);
  const display = isDecimal ? count.toFixed(1) : Math.round(count).toString();

  return (
    <div
      className="flex flex-col items-center px-6 py-4 rounded-xl transition-all duration-500"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(8px)',
      }}
    >
      <span
        className="text-3xl font-black tabular-nums leading-none"
        style={{ color: 'var(--teal)' }}
      >
        {pill.suffix === 'B' ? `$${display}B` : `${display}${pill.suffix}`}
      </span>
      <span className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
        {pill.label}
      </span>
    </div>
  );
}

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(45,212,191,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,0.04) 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          background: 'radial-gradient(ellipse, rgba(45,212,191,0.08) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      <div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        {/* Badge */}
        <div className="mb-6">
          <span
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full"
            style={{
              color: 'var(--teal)',
              border: '1px solid rgba(45,212,191,0.25)',
              background: 'var(--teal-dim)',
            }}
          >
            Stanford AI Index · 2026
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-black leading-tight tracking-tight mb-6"
          style={{
            fontSize: 'clamp(2.8rem, 8vw, 5rem)',
            color: 'var(--text)',
          }}
        >
          The State of AI
          <br />
          <span style={{ color: 'var(--teal)' }}>in 2026</span>
        </h1>

        {/* Subhead */}
        <p
          className="text-xl leading-relaxed mb-12 max-w-2xl mx-auto"
          style={{ color: 'var(--text-muted)' }}
        >
          Stanford&apos;s annual AI Index — what it means for the world&apos;s leading learning
          company.
        </p>

        {/* Animated stat pills */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          {STAT_PILLS.map((pill, i) => (
            <AnimatedStatPill key={pill.label} pill={pill} index={i} />
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#takeaways"
            className="inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-xl transition-all text-base"
            style={{
              background: 'var(--teal)',
              color: '#0a0a0f',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            See the findings ↓
          </a>
          <Link
            href="/explore"
            className="inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-xl transition-all text-base"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            Explore by chapter
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: mounted ? 0.5 : 0,
          transition: 'opacity 0.8s ease 1.2s',
        }}
      >
        <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-dim)' }}>
          Scroll
        </span>
        <div
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, var(--text-dim), transparent)' }}
        />
      </div>
    </section>
  );
}
