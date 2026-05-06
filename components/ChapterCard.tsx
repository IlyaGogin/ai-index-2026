'use client';

import Link from 'next/link';
import { Chapter } from '@/lib/data';

interface ChapterCardProps {
  chapter: Chapter;
  index: number;
}

export default function ChapterCard({ chapter, index }: ChapterCardProps) {
  return (
    <Link
      href={`/explore/${chapter.id}`}
      className="group block rounded-xl p-6 transition-all duration-200"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        textDecoration: 'none',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(45,212,191,0.35)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 28px rgba(45,212,191,0.1)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Chapter number */}
      <div className="flex items-start justify-between mb-4">
        <span
          className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded"
          style={{ color: 'var(--teal)', background: 'var(--teal-dim)' }}
        >
          Ch. {chapter.number}
        </span>
        <span className="text-xs" style={{ color: 'var(--text-dim)' }}>
          {chapter.findings.length} findings
        </span>
      </div>

      {/* Title */}
      <h3
        className="font-bold text-base mb-2 leading-snug"
        style={{ color: 'var(--text)' }}
      >
        {chapter.title}
      </h3>

      {/* Summary snippet */}
      <p
        className="text-sm leading-relaxed mb-4"
        style={{
          color: 'var(--text-muted)',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical' as const,
          overflow: 'hidden',
        }}
      >
        {chapter.summary}
      </p>

      {/* Explore link */}
      <span
        className="text-sm font-medium inline-flex items-center gap-1 transition-transform group-hover:translate-x-1"
        style={{ color: 'var(--teal)' }}
      >
        Explore →
      </span>
    </Link>
  );
}
