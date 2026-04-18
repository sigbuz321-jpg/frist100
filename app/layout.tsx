import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hectomil — Your Path to Eight Zeros',
  description: 'Personal wealth tracker untuk mencapai 100,000,000 IDR pertamamu. Track, analyze, and project your wealth.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}