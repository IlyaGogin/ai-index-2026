import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getChapter, getChapters } from '@/lib/data';
import FindingCard from '@/components/FindingCard';

export async function generateStaticParams() {
  return getChapters().map((c) => ({ chapter: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: id } = await params;
  const chapter = getChapter(id);
  if (!chapter) return { title: 'Chapter Not Found' };
  return {
    title: `${chapter.title} — Stanford AI Index 2026`,
    description: chapter.summary,
  };
}

export default async function ChapterDetailPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter: id } = await params;
  const chapter = getChapter(id);

  if (!chapter) notFound();

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Chapter Header */}
      <div
        className="py-16 px-6"
        style={{
          borderBottom: '1px solid var(--border)',
          background:
            'linear-gradient(180deg, rgba(45,212,191,0.06) 0%, transparent 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm mb-8" style={{ color: 'var(--text-dim)' }}>
            <Link
              href="/explore"
              className="hover:opacity-80 transition-opacity"
              style={{ color: 'var(--text-muted)' }}
            >
              Chapters
            </Link>
            <span>›</span>
            <span style={{ color: 'var(--text)' }}>{chapter.title}</span>
          </nav>

          {/* Chapter meta */}
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded"
              style={{ color: 'var(--teal)', background: 'var(--teal-dim)' }}
            >
              Chapter {chapter.number}
            </span>
            {chapter.pageRange && (
              <span className="text-xs" style={{ color: 'var(--text-dim)' }}>
                pp. {chapter.pageRange[0]}–{chapter.pageRange[1]}
              </span>
            )}
          </div>

          <h1
            className="font-black mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--text)' }}
          >
            {chapter.title}
          </h1>

          <p className="text-lg max-w-3xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {chapter.summary}
          </p>

          {/* Stats */}
          <div className="flex gap-8 mt-8">
            <div>
              <div className="text-2xl font-black" style={{ color: 'var(--text)' }}>
                {chapter.findings.length}
              </div>
              <div className="text-sm" style={{ color: 'var(--text-dim)' }}>
                Findings
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Findings */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {chapter.findings.map((finding) => (
            <FindingCard key={finding.id} finding={finding} />
          ))}
        </div>

        {/* Back link */}
        <div className="mt-16 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
          <Link
            href="/explore"
            className="text-sm font-semibold transition-opacity hover:opacity-70 inline-flex items-center gap-1"
            style={{ color: 'var(--teal)' }}
          >
            ← Back to all chapters
          </Link>
        </div>
      </div>
    </div>
  );
}
