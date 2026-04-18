import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function StatCard({
  label,
  value,
  accent,
  hint,
}: {
  label: string;
  value: string;
  accent?: 'emerald' | 'amber' | 'red';
  hint?: string;
}) {
  return (
    <Card className="bg-neutral-900 border-neutral-800">
      <CardContent className="p-5">
        <p className="text-xs uppercase tracking-wide text-neutral-400">{label}</p>
        <p
          className={cn(
            'text-2xl font-semibold mt-2',
            accent === 'emerald' && 'text-emerald-400',
            accent === 'amber' && 'text-amber-400',
            accent === 'red' && 'text-red-400',
          )}
        >
          {value}
        </p>
        {hint && <p className="text-xs text-neutral-500 mt-1">{hint}</p>}
      </CardContent>
    </Card>
  );
}
