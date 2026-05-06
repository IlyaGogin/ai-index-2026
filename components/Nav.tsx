'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{
        background: 'rgba(10,10,15,0.85)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold" style={{ color: 'var(--text)' }}>
          <span
            className="text-xs font-bold tracking-widest uppercase px-2 py-0.5 rounded"
            style={{ background: 'var(--teal-dim)', color: 'var(--teal)', border: '1px solid rgba(45,212,191,0.2)' }}
          >
            2026
          </span>
          <span className="text-sm tracking-wide">AI Index</span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6 text-sm">
          <Link
            href="/"
            className="transition-colors"
            style={{ color: pathname === '/' ? 'var(--text)' : 'var(--text-muted)' }}
          >
            Overview
          </Link>
          <Link
            href="/explore"
            className="transition-colors"
            style={{ color: pathname.startsWith('/explore') ? 'var(--text)' : 'var(--text-muted)' }}
          >
            Explore
          </Link>
          <a
            href="https://aiindex.stanford.edu/report/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block transition-opacity hover:opacity-80 text-xs tracking-wide"
            style={{ color: 'var(--teal)' }}
          >
            Full Report ↗
          </a>
        </div>
      </div>
    </nav>
  );
}
