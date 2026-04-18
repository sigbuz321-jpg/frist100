import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { TrendingUp, Target, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <nav className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
        <div className="font-semibold text-lg tracking-tight">
          hectomil
        </div>
        <div className="flex gap-3">
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 pt-24 pb-24">
        <div className="space-y-8">
          <div className="inline-block px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/50 text-xs text-neutral-400">
            Wealth tracking, simplified
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
            Your path to
            <br />
            <span className="text-emerald-400">eight zeros.</span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-xl leading-relaxed">
            Track every rupiah. Spot the leaks. Project compound growth.
            Hectomil membantumu mencapai 100 juta pertama dengan disiplin
            dan data — bukan tebakan.
          </p>
          <div className="flex gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg">Start tracking →</Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Sign in
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-800 mt-24 rounded-lg overflow-hidden border border-neutral-800">
          <Feature
            icon={<Target className="w-5 h-5 text-emerald-400" />}
            title="Target 100M"
            desc="Progress bar visual menuju target pertamamu dengan estimasi waktu berbasis data."
          />
          <Feature
            icon={<TrendingUp className="w-5 h-5 text-emerald-400" />}
            title="Compound Projection"
            desc="Hitung kapan target tercapai dengan compound interest calculator interaktif."
          />
          <Feature
            icon={<Zap className="w-5 h-5 text-emerald-400" />}
            title="Leak Detector"
            desc="Temukan kategori pengeluaran yang diam-diam menggerus savings rate."
          />
        </div>
      </main>

      <footer className="border-t border-neutral-900 mt-24">
        <div className="max-w-6xl mx-auto px-6 py-8 flex justify-between text-sm text-neutral-500">
          <span>hectomil</span>
          <span>Built for the first 100M.</span>
        </div>
      </footer>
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
    <div className="bg-neutral-950 p-6 space-y-3">
      <div>{icon}</div>
      <h3 className="font-medium">{title}</h3>
      <p className="text-sm text-neutral-400 leading-relaxed">{desc}</p>
    </div>
  );
}