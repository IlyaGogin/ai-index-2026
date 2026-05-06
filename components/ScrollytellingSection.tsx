'use client';

import { Finding } from '@/lib/data';
import ScrollFinding from './ScrollFinding';

interface ScrollFindingData extends Finding {
  chapterTitle: string;
  chapterSlug: string;
}

interface ScrollytellingSectionProps {
  findings: ScrollFindingData[];
}

export default function ScrollytellingSection({ findings }: ScrollytellingSectionProps) {
  return (
    <div id="story">
      {/* Section header */}
      <div className="bg-slate-900 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-teal-500 text-sm font-semibold uppercase tracking-widest mb-3">
            The 10 things that matter
          </p>
          <h2 className="text-4xl font-black text-white leading-tight max-w-2xl">
            What the data says — and what it means for Pearson
          </h2>
        </div>
      </div>

      {/* Scrollytelling findings */}
      {findings.map((finding, index) => (
        <ScrollFinding key={finding.id} finding={finding} index={index} />
      ))}
    </div>
  );
}
