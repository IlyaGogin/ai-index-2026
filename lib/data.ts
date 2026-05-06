export interface ChartDataPoint {
  label: string;
  value: number;
  year?: number;
}

export interface Finding {
  id: string;
  headline: string;
  stat: string;        // full string from JSON
  detail: string;
  dataSource?: string;
  yearRange?: string;
  chartType: 'bar' | 'line' | 'number';
  chartData: ChartDataPoint[];
  pearsonAngle: string;
  pageRef?: number;
  tags?: string[];
}

export interface Chapter {
  id: string;          // STRING (e.g. "research-development")
  number: number;
  title: string;
  pageRange: [number, number];
  summary: string;
  findings: Finding[];
}

export interface TopTakeaway {
  id: string;
  headline: string;
  stat: string;
  detail: string;
  pearsonAngle: string;
}

export interface DataFile {
  reportYear: number;
  source: string;
  sourceUrl: string;
  extractedAt: string;
  topTakeaways: TopTakeaway[];
  chapters: Chapter[];
}

/**
 * Extract the first meaningful number/stat from the stat string.
 * Priority: percentage → dollar amount → multiplier → plain number
 */
export function extractStatNumber(stat: string): string {
  const pct = stat.match(/\d+\.?\d*%/);
  if (pct) return pct[0];
  const dollar = stat.match(/\$[\d.]+[BMT]?/);
  if (dollar) return dollar[0];
  const mult = stat.match(/\d+\.?\d*[xX]/);
  if (mult) return mult[0];
  const num = stat.match(/\b\d[\d,]*\b/);
  if (num) return num[0];
  return '';
}

// Cache to avoid repeated requires
let cachedData: DataFile | null = null;

export function getData(): DataFile {
  if (cachedData) return cachedData;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const raw = require('../data/findings.json') as DataFile;
  cachedData = raw;
  return raw;
}

export function getChapters(): Chapter[] {
  return getData().chapters;
}

export function getChapter(id: string): Chapter | undefined {
  return getData().chapters.find((c) => c.id === id);
}

export function getTopTakeaways(): TopTakeaway[] {
  return getData().topTakeaways;
}

export function getAllFindings(): Array<Finding & { chapterId: string; chapterTitle: string }> {
  const all: Array<Finding & { chapterId: string; chapterTitle: string }> = [];
  for (const chapter of getData().chapters) {
    for (const finding of chapter.findings) {
      all.push({ ...finding, chapterId: chapter.id, chapterTitle: chapter.title });
    }
  }
  return all;
}
