import { createClient } from '@/lib/supabase/server';
import TransactionForm from '@/components/transactions/TransactionForm';
import TransactionList from '@/components/transactions/TransactionList';

export const dynamic = 'force-dynamic';

export default async function TransactionsPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: transactions } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', user!.id)
    .order('occurred_at', { ascending: false })
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Transaksi</h1>
        <p className="text-neutral-400 text-sm">
          Track income, expense, dan investasi kamu.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TransactionForm />
        <TransactionList items={(transactions ?? []) as any} />
      </div>
    </div>
  );
}
