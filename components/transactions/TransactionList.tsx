'use client';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { idr } from '@/lib/format';
import { cn } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

type Txn = {
  id: string;
  type: 'income' | 'expense' | 'investment';
  amount: number;
  category: string;
  note: string | null;
  occurred_at: string;
};

export default function TransactionList({ items }: { items: Txn[] }) {
  const router = useRouter();
  const supabase = createClient();

  async function onDelete(id: string) {
    if (!confirm('Hapus transaksi ini?')) return;
    const { error } = await supabase.from('transactions').delete().eq('id', id);
    if (!error) router.refresh();
    else alert(error.message);
  }

  return (
    <Card className="bg-neutral-900 border-neutral-800">
      <CardHeader>
        <CardTitle className="text-base">Semua Transaksi ({items.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-neutral-500 text-center py-8">
            Belum ada transaksi. Tambah di form di atas.
          </p>
        ) : (
          <ul className="divide-y divide-neutral-800">
            {items.map((t) => (
              <li key={t.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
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
                  {t.note && <p className="text-xs text-neutral-500 truncate">{t.note}</p>}
                  <p className="text-xs text-neutral-600">{t.occurred_at}</p>
                </div>
                <div className="flex items-center gap-2">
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
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(t.id)}
                    className="text-neutral-500 hover:text-red-400 h-8 w-8"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
