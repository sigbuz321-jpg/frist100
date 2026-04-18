import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { idr } from '@/lib/format';

export default function ProgressToTarget({
  netWorth,
  target,
  monthsLeft,
}: {
  netWorth: number;
  target: number;
  monthsLeft: number;
}) {
  const pct = Math.min(100, (netWorth / target) * 100);
  const eta = !isFinite(monthsLeft)
    ? 'Tambah kontribusi bulanan'
    : monthsLeft === 0
    ? 'Tercapai 🎉'
    : `${Math.floor(monthsLeft / 12)}th ${monthsLeft % 12}bl`;

  return (
    <Card className="bg-neutral-900 border-neutral-800">
      <CardContent className="p-6 space-y-3">
        <div className="flex justify-between items-baseline text-sm">
          <span className="text-neutral-400">Progress menuju {idr(target)}</span>
          <span className="font-semibold text-lg">{pct.toFixed(1)}%</span>
        </div>
        <Progress value={pct} className="h-2 bg-neutral-800" />
        <div className="flex justify-between text-sm text-neutral-400">
          <span>
            {idr(netWorth)} / {idr(target)}
          </span>
          <span>
            Estimasi: <span className="text-neutral-100">{eta}</span>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
