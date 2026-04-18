import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Leak } from '@/lib/finance';
import { idr } from '@/lib/format';
import { AlertTriangle, TrendingUp } from 'lucide-react';

export default function LeakList({ leaks }: { leaks: Leak[] }) {
  if (leaks.length === 0) {
    return (
      <Card className="bg-neutral-900 border-neutral-800">
        <CardContent className="p-8 text-center">
          <p className="text-neutral-400">
            Tidak ada kebocoran signifikan terdeteksi. Kerja bagus! 🎉
          </p>
          <p className="text-xs text-neutral-500 mt-2">
            Perlu data expense minimal 1 bulan untuk analisis yang akurat.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {leaks.map((leak) => (
        <Card key={leak.category} className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h3 className="font-semibold">{leak.category}</h3>
              </div>
              <div className="text-right">
                <p className="text-xs text-neutral-400">Rata-rata/bulan</p>
                <p className="font-semibold text-red-400">{idr(leak.monthlyAverage)}</p>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-neutral-400">
                <span>Porsi dari total expense</span>
                <span>{(leak.shareOfSpending * 100).toFixed(1)}%</span>
              </div>
              <Progress value={leak.shareOfSpending * 100} className="h-1.5" />
            </div>

            <div className="flex items-start gap-2 bg-emerald-500/5 border border-emerald-500/20 rounded-md p-3">
              <TrendingUp className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div className="text-sm">
                <p className="text-neutral-300">
                  {leak.message}
                </p>
                <p className="text-xs text-emerald-400 mt-1 font-semibold">
                  Potensi 10 tahun: {idr(leak.projected10yAt8)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
