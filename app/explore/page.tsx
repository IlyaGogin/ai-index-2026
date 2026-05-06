import { getChapters } from '@/lib/data';
import ChapterCard from '@/components/ChapterCard';

export const metadata = {
  title: 'Explore All Chapters — Stanford AI Index 2026',
  description:
    'Browse all 9 chapters of the Stanford AI Index 2026 with Pearson implications for each finding.',
};

export default function ExplorePage() {
  const chapters = getChapters();
  const totalFindings = chapters.reduce((acc, c) => acc + c.findings.length, 0);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Page Header */}
      <div
        className="py-20 px-6"
        style={{
          borderBottom: '1px solid var(--border)',
          background:
            'linear-gradient(180deg, rgba(45,212,191,0.05) 0%, transparent 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: 'var(--teal)' }}
          >
            Stanford AI Index 2026
          </p>
          <h1
            className="font-black mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--text)' }}
          >
            Explore All Chapters
          </h1>
          <p className="text-lg max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            9 chapters. Every finding tagged with Pearson implications. Filter by what matters most
            to your work.
          </p>
        </div>
      </div>

      {/* Stats bar */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { value: '9', label: 'Chapters' },
            { value: '425', label: 'Pages distilled' },
            { value: String(totalFindings), label: 'Key findings' },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-5 text-center"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
            >
              <div
                className="font-black mb-1"
                style={{ fontSize: '2rem', color: 'var(--teal)' }}
              >
                {s.value}
              </div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Chapter grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapters.map((chapter, i) => (
            <ChapterCard key={chapter.id} chapter={chapter} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
