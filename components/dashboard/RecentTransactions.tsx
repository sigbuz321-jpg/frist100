import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { idr } from '@/lib/format';
import { cn } from '@/lib/utils';

type Txn = {
  id: string;
  type: 'income' | 'expense' | 'investment';
  amount: number;
  category: string;
  note: string | null;
  occurred_at: string;
};

export default function RecentTransactions({ items }: { items: Txn[] }) {
  return (
    <Card className="bg-neutral-900 border-neutral-800">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">Transaksi Terbaru</CardTitle>
        <Link href="/transactions" className="text-sm text-emerald-400 hover:underline">
          Lihat semua →
        </Link>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-neutral-500 text-center py-8">
            Belum ada transaksi. <Link href="/transactions" className="text-emerald-400">Tambah sekarang</Link>.
          </p>
        ) : (
          <ul className="divide-y divide-neutral-800">
            {items.map((t) => (
              <li key={t.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{t.category}</span>
                    <span
                      className={cn(
                        'text-[10px] uppercase px-1.5 py-0.5 rounded',
                        t.type === 'income' && 'bg-emerald-500/10 text-emerald-400',
                        t.type === 'expense' && 'bg-red-500/10 text-red-400',
                        t.type === 'investment' && 'bg-blue-500/10 text-blue-400',
                      )}
                    >
                      {t.type}
                    </span>
                  </div>
                  {t.note && <p className="text-xs text-neutral-500">{t.note}</p>}
                  <p className="text-xs text-neutral-600">{t.occurred_at}</p>
                </div>
                <span
                  className={cn(
                    'font-semibold tabular-nums',
                    t.type === 'income' && 'text-emerald-400',
                    t.type === 'expense' && 'text-red-400',
                    t.type === 'investment' && 'text-blue-400',
                  )}
                >
                  {t.type === 'income' ? '+' : '-'}
                  {idr(Number(t.amount))}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
