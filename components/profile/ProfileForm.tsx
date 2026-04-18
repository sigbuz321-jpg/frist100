'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { idr } from '@/lib/format';

export default function ProfileForm({
  email,
  fullName: initialName,
  targetAmount: initialTarget,
  expectedReturn: initialReturn,
}: {
  email: string;
  fullName: string;
  targetAmount: number;
  expectedReturn: number;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [fullName, setFullName] = useState(initialName);
  const [target, setTarget] = useState(initialTarget);
  const [ret, setRet] = useState(initialReturn);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErr(null);
    setMsg(null);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: fullName,
        target_amount: Math.round(target),
        expected_return: ret,
      })
      .eq('id', user!.id);

    setSaving(false);
    if (error) setErr(error.message);
    else {
      setMsg('Profil berhasil disimpan.');
      router.refresh();
    }
  }

  return (
    <Card className="bg-neutral-900 border-neutral-800 max-w-2xl">
      <CardHeader>
        <CardTitle className="text-base">Informasi Akun</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Email</Label>
            <Input value={email} disabled className="opacity-60" />
            <p className="text-xs text-neutral-500">
              Email tidak dapat diubah dari sini.
            </p>
          </div>

          <div className="space-y-2">
            <Label>Nama Lengkap</Label>
            <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label>Target Kekayaan (IDR)</Label>
            <Input
              type="number"
              min="1000000"
              step="1000000"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
            />
            <p className="text-xs text-neutral-500">
              Saat ini: {idr(target)}. Default 100 juta.
            </p>
          </div>

          <div className="space-y-2">
            <Label>Asumsi Return Tahunan (%)</Label>
            <Input
              type="number"
              step="0.5"
              min="0"
              max="50"
              value={ret}
              onChange={(e) => setRet(Number(e.target.value))}
            />
            <p className="text-xs text-neutral-500">
              Digunakan untuk proyeksi compound interest. Default 8% (sekitar rata-rata
              reksadana saham jangka panjang).
            </p>
          </div>

          {err && <p className="text-sm text-red-400">{err}</p>}
          {msg && <p className="text-sm text-emerald-400">{msg}</p>}

          <Button type="submit" disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan Profil'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
