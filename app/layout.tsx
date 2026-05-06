import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Stanford AI Index 2026 — What Matters for Pearson',
  description:
    '425 pages of Stanford research distilled into 10 key findings and an interactive chapter explorer — built for Pearson teams.',
  openGraph: {
    title: 'Stanford AI Index 2026 — What Matters for Pearson',
    description: '425 pages of data. 10 minutes to what matters.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50">
        <Nav />
        <main className="flex-1 pt-14">{children}</main>
        <footer className="bg-slate-900 border-t border-slate-800 py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              Based on{' '}
              <a
                href="https://aiindex.stanford.edu/2026/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-400 hover:text-teal-300 transition-colors"
              >
                Stanford HAI AI Index 2026
              </a>
            </p>
            <p className="text-slate-600 text-xs">
              Built for Pearson · Not an official Stanford or Pearson publication
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
