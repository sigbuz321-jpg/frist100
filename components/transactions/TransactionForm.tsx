'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Bonus', 'Lainnya'],
  expense: [
    'Food',
    'Transport',
    'Rent',
    'Utilities',
    'Entertainment',
    'Subscriptions',
    'Shopping',
    'Coffee',
    'Lainnya',
  ],
  investment: ['Stocks', 'Mutual Fund', 'Crypto', 'Bonds', 'Savings', 'Lainnya'],
};

export default function TransactionForm() {
  const router = useRouter();
  const supabase = createClient();
  const [type, setType] = useState<'income' | 'expense' | 'investment'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErr(null);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { error } = await supabase.from('transactions').insert({
      user_id: user!.id,
      type,
      amount: Math.round(Number(amount)),
      category,
      note: note || null,
      occurred_at: date,
    });
    setSaving(false);
    if (error) {
      setErr(error.message);
    } else {
      setAmount('');
      setNote('');
      router.refresh();
    }
  }

  return (
    <Card className="bg-neutral-900 border-neutral-800">
      <CardHeader>
        <CardTitle className="text-base">Tambah Transaksi</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tipe</Label>
              <Select
                value={type}
                onValueChange={(v: 'income' | 'expense' | 'investment') => {
                  setType(v);
                  setCategory(CATEGORIES[v][0]);
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                  <SelectItem value="investment">Investment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Kategori</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES[type].map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Jumlah (IDR)</Label>
              <Input
                type="number"
                inputMode="numeric"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                placeholder="50000"
              />
            </div>
            <div className="space-y-2">
              <Label>Tanggal</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Catatan (opsional)</Label>
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder="Misal: makan siang di warung"
            />
          </div>
          {err && <p className="text-sm text-red-400">{err}</p>}
          <Button type="submit" disabled={saving} className="w-full">
            {saving ? 'Menyimpan...' : 'Tambah Transaksi'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
