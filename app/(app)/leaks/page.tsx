import { createClient } from '@/lib/supabase/server';
import LeakList from '@/components/leaks/LeakList';
import { detectLeaks } from '@/lib/finance';
import { subDays, format } from 'date-fns';

export const dynamic = 'force-dynamic';

export default async function LeaksPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const since = format(subDays(new Date(), 90), 'yyyy-MM-dd');
  const { data: profile } = await supabase
    .from('profiles')
    .select('expected_return')
    .eq('id', user!.id)
    .single();

  const { data: expenses } = await supabase
    .from('transactions')
    .select('category, amount, occurred_at')
    .eq('user_id', user!.id)
    .eq('type', 'expense')
    .gte('occurred_at', since);

  const leaks = detectLeaks(
    (expenses ?? []).map((e) => ({
      category: e.category,
      amount: Number(e.amount),
      occurred_at: e.occurred_at,
    })),
    { annualReturnPct: Number(profile?.expected_return ?? 8) },
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Leak Detector</h1>
        <p className="text-neutral-400 text-sm">
          Analisis 90 hari terakhir. Kategori dengan pengeluaran besar atau gaya hidup
          (kopi, langganan, belanja) akan di-flag.
        </p>
      </header>

      <LeakList leaks={leaks} />
    </div>
  );
}
