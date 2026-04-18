import { createClient } from '@/lib/supabase/server';
import StatCard from '@/components/dashboard/StatCard';
import ProgressToTarget from '@/components/dashboard/ProgressToTarget';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import { monthsToTarget } from '@/lib/finance';
import { idr } from '@/lib/format';
import { subMonths, format } from 'date-fns';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: profile }, { data: totals }, { data: recent }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user!.id).single(),
    supabase.from('user_totals').select('*').eq('user_id', user!.id).maybeSingle(),
    supabase
      .from('transactions')
      .select('*')
      .eq('user_id', user!.id)
      .order('occurred_at', { ascending: false })
      .limit(8),
  ]);

  const income = Number(totals?.total_income ?? 0);
  const expense = Number(totals?.total_expense ?? 0);
  const invested = Number(totals?.total_invested ?? 0);
  const cash = income - expense - invested;
  const netWorth = cash + invested;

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
  const savingsRate = inc30 > 0 ? ((inc30 - exp30) / inc30) * 100 : 0;
  const monthlyContribution = Math.max(inc30 - exp30, 0);

  const target = Number(profile?.target_amount ?? 100_000_000);
  const expectedReturn = Number(profile?.expected_return ?? 8);
  const months = monthsToTarget({
    currentPrincipal: netWorth,
    monthlyContribution,
    annualReturnPct: expectedReturn,
    target,
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">
          Halo, {profile?.full_name || 'teman'} 👋
        </h1>
        <p className="text-neutral-400 text-sm">Progresmu menuju 100 juta pertama.</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Cash" value={idr(cash)} />
        <StatCard label="Invested" value={idr(invested)} accent="emerald" />
        <StatCard label="Net Worth" value={idr(netWorth)} />
        <StatCard
          label="Savings Rate 30d"
          value={`${savingsRate.toFixed(1)}%`}
          accent={savingsRate >= 20 ? 'emerald' : savingsRate >= 10 ? 'amber' : 'red'}
          hint={inc30 > 0 ? `Income 30d: ${idr(inc30)}` : 'Belum ada income 30 hari'}
        />
      </div>

      <ProgressToTarget netWorth={netWorth} target={target} monthsLeft={months} />

      <RecentTransactions items={(recent ?? []) as any} />
    </div>
  );
}
