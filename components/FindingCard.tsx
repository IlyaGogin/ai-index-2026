'use client';

import { useState } from 'react';
import { Finding } from '@/lib/data';
import PearsonAngle from './PearsonAngle';
import ChartWrapper from './ChartWrapper';

interface FindingCardProps {
  finding: Finding;
  showPearsonAngle?: boolean;
}

export default function FindingCard({ finding, showPearsonAngle = true }: FindingCardProps) {
  const [expanded, setExpanded] = useState(false);

  const isPearsonRelevant = finding.relevance === 'high';

  return (
    <div
      className={`
        bg-white border rounded-xl overflow-hidden transition-all duration-200
        ${isPearsonRelevant ? 'border-teal-200' : 'border-slate-200'}
      `}
    >
      {isPearsonRelevant && (
        <div className="bg-teal-600 px-4 py-1.5 flex items-center gap-2">
          <span className="text-xs font-semibold text-white uppercase tracking-widest">
            High Relevance to Pearson
          </span>
        </div>
      )}

      <div className="p-6">
        {/* Stat */}
        <div className="mb-4">
          <span className="text-5xl font-black text-slate-900 leading-none tabular-nums">
            {finding.stat}
          </span>
          <p className="text-slate-500 text-sm mt-1">{finding.statLabel}</p>
        </div>

        {/* Headline */}
        <h3 className="font-bold text-slate-900 text-lg leading-snug mb-3">
          {finding.headline}
        </h3>

        {/* Detail (expandable) */}
        <button
          onClick={() => setExpanded((e) => !e)}
          className="text-teal-600 text-sm font-medium mb-3 hover:text-teal-700 transition-colors"
        >
          {expanded ? 'Show less ↑' : 'Read more ↓'}
        </button>

        {expanded && (
          <p className="text-slate-600 text-sm leading-relaxed mb-4">{finding.detail}</p>
        )}

        {/* Chart */}
        {finding.chartData && finding.chartData.length > 0 && (
          <div className="mt-2 mb-4">
            <ChartWrapper type={finding.chartType} data={finding.chartData} height={180} />
          </div>
        )}

        {/* Pearson Angle */}
        {showPearsonAngle && (
          <PearsonAngle text={finding.pearsonAngle} compact />
        )}
      </div>
    </div>
  );
}
