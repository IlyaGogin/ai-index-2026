import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Stanford AI Index 2026 — What It Means for Pearson',
  description:
    'Interactive explorer of Stanford\'s annual AI Index. Key findings, charts, and Pearson implications — built for Pearson teams.',
  openGraph: {
    title: 'Stanford AI Index 2026 — What It Means for Pearson',
    description: '425 pages of data. 10 minutes to what matters.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body
        className="min-h-full flex flex-col"
        style={{ background: 'var(--bg)', color: 'var(--text)' }}
      >
        <Nav />
        <main className="flex-1 pt-14">{children}</main>
        <footer
          style={{
            borderTop: '1px solid var(--border)',
            background: 'rgba(255,255,255,0.02)',
          }}
          className="py-8"
        >
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm" style={{ color: 'var(--text-dim)' }}>
              Based on{' '}
              <a
                href="https://aiindex.stanford.edu/report/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--teal)' }}
                className="hover:opacity-80 transition-opacity"
              >
                Stanford HAI AI Index 2026
              </a>
            </p>
            <p className="text-xs" style={{ color: 'var(--text-dim)' }}>
              Built for Pearson · Not an official Stanford or Pearson publication
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
