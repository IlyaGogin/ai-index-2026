import { getTopTakeaways, getChapters, extractStatNumber } from '@/lib/data';
import HeroSection from '@/components/HeroSection';
import ChapterCard from '@/components/ChapterCard';
import Link from 'next/link';

export default function HomePage() {
  const takeaways = getTopTakeaways();
  const chapters = getChapters();

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Top Takeaways */}
      <section
        id="takeaways"
        className="py-24 px-6"
        style={{ background: 'var(--bg)' }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="mb-12">
            <p
              className="text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: 'var(--teal)' }}
            >
              Top Takeaways
            </p>
            <h2
              className="font-black leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--text)' }}
            >
              12 things that matter most
            </h2>
            <p className="mt-3 text-lg max-w-2xl" style={{ color: 'var(--text-muted)' }}>
              From 425 pages of Stanford research, filtered for Pearson relevance.
            </p>
          </div>

          {/* Takeaway cards — 3 col grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {takeaways.map((t, i) => {
              const statNum = extractStatNumber(t.stat);
              return (
                <div
                  key={t.id}
                  className="rounded-xl p-6 flex flex-col gap-4 transition-all duration-200"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {/* Index */}
                  <span className="text-xs font-bold" style={{ color: 'var(--text-dim)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Big stat */}
                  {statNum && (
                    <div
                      className="font-black leading-none tabular-nums"
                      style={{
                        fontSize: 'clamp(2rem, 5vw, 3rem)',
                        color: 'var(--teal)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {statNum}
                    </div>
                  )}

                  {/* Headline */}
                  <h3
                    className="font-bold text-base leading-snug"
                    style={{ color: 'var(--text)' }}
                  >
                    {t.headline}
                  </h3>

                  {/* Stat detail */}
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {t.stat}
                  </p>

                  {/* Pearson angle */}
                  <div
                    className="mt-auto pt-4 pl-3"
                    style={{
                      borderTop: '1px solid var(--border)',
                      borderLeft: '2px solid var(--teal)',
                    }}
                  >
                    <p
                      className="text-xs font-bold uppercase tracking-widest mb-1"
                      style={{ color: 'var(--teal)' }}
                    >
                      Pearson
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: 'rgba(45,212,191,0.75)' }}>
                      {t.pearsonAngle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter Grid */}
      <section
        className="py-24 px-6"
        style={{ borderTop: '1px solid var(--border)', background: 'rgba(255,255,255,0.01)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: 'var(--teal)' }}
              >
                All 9 Chapters
              </p>
              <h2
                className="font-black"
                style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: 'var(--text)' }}
              >
                Explore the full report
              </h2>
            </div>
            <Link
              href="/explore"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold transition-opacity hover:opacity-70"
              style={{ color: 'var(--teal)' }}
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapters.map((chapter, i) => (
              <ChapterCard key={chapter.id} chapter={chapter} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/explore"
              className="inline-flex items-center gap-1 text-sm font-semibold"
              style={{ color: 'var(--teal)' }}
            >
              View all chapters →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section
        className="py-20 px-6"
        style={{
          background: 'linear-gradient(135deg, rgba(45,212,191,0.08) 0%, rgba(45,212,191,0.03) 100%)',
          borderTop: '1px solid rgba(45,212,191,0.15)',
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="font-black mb-4"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--text)' }}
          >
            425 pages of data.
            <br />
            <span style={{ color: 'var(--teal)' }}>10 minutes to what matters.</span>
          </h2>
          <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Drill into every chapter, every finding, every Pearson implication.
          </p>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-xl text-base transition-opacity hover:opacity-85"
            style={{
              background: 'var(--teal)',
              color: '#0a0a0f',
            }}
          >
            Explore all findings →
          </Link>
        </div>
      </section>
    </>
  );
}
