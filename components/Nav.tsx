'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart2 } from 'lucide-react';

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-white font-semibold">
          <BarChart2 className="w-5 h-5 text-teal-400" />
          <span className="text-sm tracking-wide">AI Index 2026</span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6 text-sm">
          <Link
            href="/"
            className={`transition-colors ${
              pathname === '/'
                ? 'text-white font-medium'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            The Story
          </Link>
          <Link
            href="/explore"
            className={`transition-colors ${
              pathname.startsWith('/explore')
                ? 'text-white font-medium'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Explore Chapters
          </Link>
          <a
            href="https://aiindex.stanford.edu/2026/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors hidden sm:block"
          >
            Full Report ↗
          </a>
        </div>
      </div>
    </nav>
  );
}
