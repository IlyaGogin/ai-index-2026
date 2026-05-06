'use client';

import { useState } from 'react';
import { Finding, extractStatNumber } from '@/lib/data';
import ChartWrapper from './ChartWrapper';

interface FindingCardProps {
  finding: Finding;
  showPearsonAngle?: boolean;
}

export default function FindingCard({ finding, showPearsonAngle = true }: FindingCardProps) {
  const [expanded, setExpanded] = useState(false);
  const statNum = extractStatNumber(finding.stat);

  return (
    <div
      className="rounded-xl overflow-hidden flex flex-col transition-all duration-200"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(45,212,191,0.3)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 32px rgba(45,212,191,0.08)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      <div className="p-6 flex-1">
        {/* Big stat */}
        {statNum && (
          <div
            className="text-4xl font-black tabular-nums leading-none mb-3"
            style={{ color: 'var(--teal)', letterSpacing: '-0.02em' }}
          >
            {statNum}
          </div>
        )}

        {/* Headline */}
        <h3
          className="font-bold text-lg leading-snug mb-3"
          style={{ color: 'var(--text)' }}
        >
          {finding.headline}
        </h3>

        {/* Stat detail (full string) */}
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
          {finding.stat}
        </p>

        {/* Expandable detail */}
        {finding.detail && (
          <>
            <button
              onClick={() => setExpanded((e) => !e)}
              className="text-sm font-medium mb-3 transition-opacity hover:opacity-70"
              style={{ color: 'var(--teal)' }}
            >
              {expanded ? 'Less ↑' : 'More ↓'}
            </button>
            {expanded && (
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                {finding.detail}
              </p>
            )}
          </>
        )}

        {/* Chart */}
        {finding.chartData && finding.chartData.length > 0 && finding.chartType !== 'number' && (
          <div
            className="mt-2 mb-4 rounded-lg p-3"
            style={{ background: 'rgba(0,0,0,0.3)' }}
          >
            <ChartWrapper
              type={finding.chartType}
              data={finding.chartData}
              height={180}
            />
          </div>
        )}

        {/* Source */}
        {(finding.dataSource || finding.pageRef) && (
          <p className="text-xs mt-2" style={{ color: 'var(--text-dim)' }}>
            {finding.dataSource && <span>{finding.dataSource}</span>}
            {finding.dataSource && finding.pageRef && <span> · </span>}
            {finding.pageRef && <span>p.{finding.pageRef}</span>}
          </p>
        )}
      </div>

      {/* Pearson Angle */}
      {showPearsonAngle && finding.pearsonAngle && (
        <div
          className="px-6 py-4"
          style={{
            borderTop: '1px solid var(--border)',
            borderLeft: '3px solid var(--teal)',
            background: 'rgba(45,212,191,0.04)',
          }}
        >
          <p
            className="text-xs font-bold uppercase tracking-widest mb-1.5"
            style={{ color: 'var(--teal)' }}
          >
            Pearson Angle
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(45,212,191,0.85)' }}>
            {finding.pearsonAngle}
          </p>
        </div>
      )}
    </div>
  );
}
