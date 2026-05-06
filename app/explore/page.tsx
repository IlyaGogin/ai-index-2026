import { getChapters } from '@/lib/data';
import ChapterCard from '@/components/ChapterCard';

export const metadata = {
  title: 'Explore All Chapters — Stanford AI Index 2026',
  description: 'Browse all 9 chapters of the Stanford AI Index 2026 with Pearson implications for each finding.',
};

export default function ExplorePage() {
  const chapters = getChapters();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Stanford AI Index 2026
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Explore All Chapters
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            9 chapters. Every finding tagged with Pearson implications. Filter by what matters most
            to your work.
          </p>
        </div>
      </div>

      {/* Chapter Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { value: '9', label: 'Chapters' },
            { value: '425', label: 'Pages distilled' },
            { value: chapters.reduce((acc, c) => acc + c.findingCount, 0).toString(), label: 'Key findings' },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white border border-slate-200 rounded-xl p-4 text-center"
            >
              <div className="text-3xl font-black text-teal-700 mb-1">{s.value}</div>
              <div className="text-slate-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {chapters.map((chapter, i) => (
            <ChapterCard key={chapter.slug} chapter={chapter} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
