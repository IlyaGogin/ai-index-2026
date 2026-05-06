import { getScrollyFindings, getChapters } from '@/lib/data';
import HeroSection from '@/components/HeroSection';
import ScrollytellingSection from '@/components/ScrollytellingSection';
import ChapterCard from '@/components/ChapterCard';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const scrollyFindings = getScrollyFindings();
  const chapters = getChapters();

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Scrollytelling */}
      <ScrollytellingSection findings={scrollyFindings} />

      {/* Chapter preview section */}
      <section className="bg-slate-50 py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-2">
                All 9 chapters
              </p>
              <h2 className="text-3xl font-black text-slate-900">Explore the full report</h2>
            </div>
            <Link
              href="/explore"
              className="hidden sm:inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors text-sm"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Chapter grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapters.map((chapter, i) => (
              <ChapterCard key={chapter.slug} chapter={chapter} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
            >
              View all chapters <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-teal-700 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black text-white mb-4">
            425 pages of data.
            <br />
            10 minutes to what matters.
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Explore every chapter, filter by Pearson relevance, and drill into the findings that
            will shape your next product decision.
          </p>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 bg-white text-teal-800 font-bold px-8 py-4 rounded-xl hover:bg-teal-50 transition-colors text-base"
          >
            Explore all findings <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
