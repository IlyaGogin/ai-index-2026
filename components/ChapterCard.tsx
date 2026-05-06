import Link from 'next/link';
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
import { Chapter } from '@/lib/data';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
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

interface ChapterCardProps {
  chapter: Chapter;
  index: number;
}

export default function ChapterCard({ chapter, index }: ChapterCardProps) {
  const Icon = iconMap[chapter.icon] ?? BarChart2Fallback;

  return (
    <Link
      href={`/explore/${chapter.slug}`}
      className="group block bg-white border border-slate-200 rounded-xl p-6 hover:border-teal-500 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-200"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-teal-50 group-hover:text-teal-700 flex items-center justify-center transition-colors">
          <Icon className="w-5 h-5 text-slate-500 group-hover:text-teal-600 transition-colors" />
        </div>
        <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
          Ch. {index + 1}
        </span>
      </div>

      {/* Content */}
      <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-teal-800 transition-colors">
        {chapter.title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
        {chapter.keyFinding}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">{chapter.findingCount} findings</span>
        <span className="text-xs font-medium text-teal-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
          Explore →
        </span>
      </div>
    </Link>
  );
}

// Fallback icon component
function BarChart2Fallback({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="18" y="3" width="4" height="18" rx="1" />
      <rect x="10" y="8" width="4" height="13" rx="1" />
      <rect x="2" y="13" width="4" height="8" rx="1" />
    </svg>
  );
}
