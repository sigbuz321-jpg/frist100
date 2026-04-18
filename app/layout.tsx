import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'First100 — Jalan Menuju 100 Juta Pertama',
  description: 'Personal wealth tracker untuk mencapai 100,000,000 IDR pertamamu.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
