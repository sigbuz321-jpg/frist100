import { createClient } from '@/lib/supabase/server';
import ProjectionChart from '@/components/projection/ProjectionChart';
import { subMonths, format } from 'date-fns';

export const dynamic = 'force-dynamic';

export default async function ProjectionPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: profile }, { data: totals }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user!.id).single(),
    supabase.from('user_totals').select('*').eq('user_id', user!.id).maybeSingle(),
  ]);

  const income = Number(totals?.total_income ?? 0);
  const expense = Number(totals?.total_expense ?? 0);
  const invested = Number(totals?.total_invested ?? 0);
  const netWorth = income - expense;

  const since = format(subMonths(new Date(), 1), 'yyyy-MM-dd');
  const { data: last30 } = await supabase
    .from('transactions')
    .select('type,amount')
    .eq('user_id', user!.id)
    .gte('occurred_at', since);

  const inc30 = (last30 ?? [])
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + Number(t.amount), 0);
  const exp30 = (last30 ?? [])
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + Number(t.amount), 0);
  const monthlyContribution = Math.max(inc30 - exp30, 0);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Wealth Projection</h1>
        <p className="text-neutral-400 text-sm">
          Ubah parameter untuk melihat skenario yang berbeda. Default diisi dari data kamu.
        </p>
      </header>

      <ProjectionChart
        initialPrincipal={netWorth}
        initialMonthly={monthlyContribution}
        initialReturn={Number(profile?.expected_return ?? 8)}
        target={Number(profile?.target_amount ?? 100_000_000)}
      />
    </div>
  );
}
