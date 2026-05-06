export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface Finding {
  id: string;
  headline: string;
  stat: string;
  statLabel: string;
  detail: string;
  pearsonAngle: string;
  chartType: 'bar' | 'line' | 'number';
  chartData: ChartDataPoint[];
  relevance: 'high' | 'medium' | 'low';
  featured: boolean;
}

export interface Chapter {
  id: number;
  slug: string;
  title: string;
  icon: string;
  summary: string;
  keyFinding: string;
  findingCount: number;
  findings: Finding[];
}

export interface DataFile {
  meta: {
    title: string;
    year: number;
    totalPages: number;
    publishedBy: string;
  };
  chapters: Chapter[];
}

// Placeholder data used as fallback
const placeholderData: DataFile = {
  meta: {
    title: 'Stanford AI Index 2026',
    year: 2026,
    totalPages: 425,
    publishedBy: 'Stanford HAI',
  },
  chapters: [],
};

// Load data — tries findings.json first, falls back to placeholder
let cachedData: DataFile | null = null;

export function getData(): DataFile {
  if (cachedData) return cachedData;

  try {
    // Dynamic require for JSON data file
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const raw = require('../data/findings.json') as DataFile;
    cachedData = raw;
    return raw;
  } catch {
    console.warn('[data] findings.json not found, using placeholder data');
    cachedData = placeholderData;
    return placeholderData;
  }
}

export function getChapters(): Chapter[] {
  return getData().chapters.map((c) => ({ ...c, slug: c.slug ?? c.id }));
}

export function getChapter(slug: string): Chapter | undefined {
  return getData().chapters
    .map((c) => ({ ...c, slug: c.slug ?? c.id }))
    .find((c) => c.slug === slug);
}

export function getFeaturedFindings(): Array<Finding & { chapterTitle: string; chapterSlug: string }> {
  const data = getData();
  const featured: Array<Finding & { chapterTitle: string; chapterSlug: string }> = [];

  for (const chapter of data.chapters) {
    for (const finding of chapter.findings) {
      if (finding.featured) {
        featured.push({
          ...finding,
          chapterTitle: chapter.title,
          chapterSlug: chapter.slug ?? chapter.id,
        });
      }
    }
  }

  return featured;
}

export function getAllFindings(): Array<Finding & { chapterTitle: string; chapterSlug: string }> {
  const data = getData();
  const all: Array<Finding & { chapterTitle: string; chapterSlug: string }> = [];

  for (const chapter of data.chapters) {
    for (const finding of chapter.findings) {
      all.push({
        ...finding,
        chapterTitle: chapter.title,
        chapterSlug: chapter.slug ?? chapter.id,
      });
    }
  }

  return all;
}

// Top 10 findings for the scrollytelling section
export function getScrollyFindings() {
  // Priority: featured first, then high relevance, limited to 10
  const all = getAllFindings();
  const featured = all.filter((f) => f.featured);
  const highRelevance = all.filter((f) => !f.featured && f.relevance === 'high');
  const rest = all.filter((f) => f.relevance !== 'high' && !f.featured);

  return [...featured, ...highRelevance, ...rest].slice(0, 10);
}
