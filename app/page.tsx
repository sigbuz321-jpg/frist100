import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { TrendingUp, Target, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <nav className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <div className="font-bold text-xl">
          First<span className="text-emerald-400">100</span>
        </div>
        <div className="flex gap-3">
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="/signup">
            <Button>Mulai Gratis</Button>
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 pt-20 pb-24">
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Jalan Menuju <span className="text-emerald-400">100 Juta</span> Pertamamu
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            Track penghasilan, deteksi kebocoran, dan proyeksikan kekayaanmu. First100
            membantu kamu disiplin menuju target 100,000,000 IDR pertama.
          </p>
          <div className="flex gap-3 justify-center pt-4">
            <Link href="/signup">
              <Button size="lg">Mulai Sekarang — Gratis</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Sudah Punya Akun
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20">
          <Feature
            icon={<Target className="w-6 h-6 text-emerald-400" />}
            title="Target 100 Juta"
            desc="Progress bar visual menuju target pertamamu."
          />
          <Feature
            icon={<TrendingUp className="w-6 h-6 text-emerald-400" />}
            title="Wealth Projection"
            desc="Hitung berapa lama sampai target dengan compound interest."
          />
          <Feature
            icon={<Zap className="w-6 h-6 text-emerald-400" />}
            title="Leak Detector"
            desc="Temukan kebocoran pengeluaran tersembunyi."
          />
        </div>
      </main>
    </div>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 space-y-3">
      <div>{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-neutral-400">{desc}</p>
    </div>
  );
}
