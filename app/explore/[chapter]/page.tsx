import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getChapter, getChapters } from '@/lib/data';
import FindingCard from '@/components/FindingCard';
import {
  FlaskConical,
  Cpu,
  Shield,
  TrendingUp,
  Microscope,
  Heart,
  GraduationCap,
  Scale,
  Users,
} from 'lucide-react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  FlaskConical,
  Cpu,
  Shield,
  TrendingUp,
  Microscope,
  Heart,
  GraduationCap,
  Scale,
  Users,
};

export async function generateStaticParams() {
  const chapters = getChapters();
  return chapters.map((c) => ({ chapter: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return { title: 'Chapter Not Found' };
  return {
    title: `${chapter.title} — Stanford AI Index 2026`,
    description: chapter.summary,
  };
}

interface FilterBarProps {
  active: string;
}

function FilterBar({ active }: FilterBarProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {['all', 'high'].map((f) => (
        <div
          key={f}
          className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors cursor-default ${
            active === f
              ? 'bg-teal-600 text-white border-teal-600'
              : 'bg-white text-slate-600 border-slate-200'
          }`}
        >
          {f === 'all' ? 'All findings' : 'Most relevant to Pearson'}
        </div>
      ))}
    </div>
  );
}

export default async function ChapterDetailPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter: slug } = await params;
  const chapter = getChapter(slug);

  if (!chapter) notFound();

  const Icon = iconMap[chapter.icon];
  const highFindings = chapter.findings.filter((f) => f.relevance === 'high');
  const otherFindings = chapter.findings.filter((f) => f.relevance !== 'high');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Chapter Header */}
      <div className="bg-slate-900 py-14">
        <div className="max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
            <Link href="/explore" className="hover:text-teal-400 transition-colors">
              Chapters
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-300">{chapter.title}</span>
          </nav>

          <div className="flex items-start gap-5">
            {Icon && (
              <div className="w-14 h-14 rounded-xl bg-teal-900/40 border border-teal-800/60 flex items-center justify-center flex-shrink-0">
                <Icon className="w-7 h-7 text-teal-400" />
              </div>
            )}
            <div>
              <p className="text-teal-400 text-xs font-semibold uppercase tracking-widest mb-1">
                Chapter {chapter.id}
              </p>
              <h1 className="text-4xl font-black text-white mb-3">{chapter.title}</h1>
              <p className="text-slate-400 text-lg leading-relaxed max-w-3xl">{chapter.summary}</p>
            </div>
          </div>

          {/* Chapter stats */}
          <div className="mt-8 flex flex-wrap gap-6">
            <div>
              <div className="text-2xl font-black text-white">{chapter.findings.length}</div>
              <div className="text-slate-500 text-sm">Findings</div>
            </div>
            <div>
              <div className="text-2xl font-black text-teal-400">{highFindings.length}</div>
              <div className="text-slate-500 text-sm">High Pearson relevance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Findings */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <FilterBar active="all" />
        </div>

        {/* High relevance findings first */}
        {highFindings.length > 0 && (
          <div className="mb-10">
            <h2 className="text-sm font-semibold text-teal-600 uppercase tracking-widest mb-5">
              High Relevance to Pearson
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {highFindings.map((finding) => (
                <FindingCard key={finding.id} finding={finding} />
              ))}
            </div>
          </div>
        )}

        {/* Other findings */}
        {otherFindings.length > 0 && (
          <div>
            {highFindings.length > 0 && (
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-5">
                Additional Findings
              </h2>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {otherFindings.map((finding) => (
                <FindingCard key={finding.id} finding={finding} />
              ))}
            </div>
          </div>
        )}

        {/* Back link */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <Link
            href="/explore"
            className="text-teal-600 font-semibold hover:text-teal-700 transition-colors text-sm inline-flex items-center gap-1"
          >
            ← Back to all chapters
          </Link>
        </div>
      </div>
    </div>
  );
}
