'use client';
import { useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { projectWealth, monthsToTarget } from '@/lib/finance';
import { idr, idrCompact } from '@/lib/format';

export default function ProjectionChart({
  initialPrincipal,
  initialMonthly,
  initialReturn,
  target,
}: {
  initialPrincipal: number;
  initialMonthly: number;
  initialReturn: number;
  target: number;
}) {
  const [principal, setPrincipal] = useState(initialPrincipal);
  const [monthly, setMonthly] = useState(initialMonthly);
  const [ret, setRet] = useState(initialReturn);
  const [horizon, setHorizon] = useState(60); // bulan

  const data = useMemo(() => {
    const series = projectWealth({
      currentPrincipal: principal,
      monthlyContribution: monthly,
      annualReturnPct: ret,
      months: horizon,
    });
    return [{ month: 0, value: principal }, ...series];
  }, [principal, monthly, ret, horizon]);

  const etaMonths = monthsToTarget({
    currentPrincipal: principal,
    monthlyContribution: monthly,
    annualReturnPct: ret,
    target,
  });
  const finalValue = data[data.length - 1].value;

  return (
    <div className="space-y-6">
      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader>
          <CardTitle className="text-base">Parameter Proyeksi</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label>Modal Awal (IDR)</Label>
            <Input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))}
            />
          </div>
          <div className="space-y-2">
            <Label>Setoran Bulanan (IDR)</Label>
            <Input
              type="number"
              value={monthly}
              onChange={(e) => setMonthly(Math.max(0, Number(e.target.value)))}
            />
          </div>
          <div className="space-y-2">
            <Label>Return Tahunan (%)</Label>
            <Input
              type="number"
              step="0.5"
              value={ret}
              onChange={(e) => setRet(Number(e.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label>Horizon (bulan)</Label>
            <Input
              type="number"
              min="1"
              max="600"
              value={horizon}
              onChange={(e) => setHorizon(Math.max(1, Number(e.target.value)))}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-5">
            <p className="text-xs uppercase text-neutral-400">
              Nilai di bulan ke-{horizon}
            </p>
            <p className="text-2xl font-semibold mt-2 text-emerald-400">
              {idr(finalValue)}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-5">
            <p className="text-xs uppercase text-neutral-400">
              Waktu mencapai {idrCompact(target)}
            </p>
            <p className="text-2xl font-semibold mt-2">
              {!isFinite(etaMonths)
                ? 'Tak tercapai'
                : etaMonths === 0
                ? 'Sudah tercapai'
                : `${Math.floor(etaMonths / 12)}th ${etaMonths % 12}bl`}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-5">
            <p className="text-xs uppercase text-neutral-400">Total Setoran</p>
            <p className="text-2xl font-semibold mt-2">
              {idr(principal + monthly * horizon)}
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Bunga: {idr(Math.max(0, finalValue - principal - monthly * horizon))}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader>
          <CardTitle className="text-base">Grafik Proyeksi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                <XAxis
                  dataKey="month"
                  stroke="#737373"
                  tick={{ fontSize: 12 }}
                  label={{ value: 'Bulan', position: 'insideBottom', offset: -5, fill: '#737373' }}
                />
                <YAxis
                  stroke="#737373"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(v) => idrCompact(v)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#171717',
                    border: '1px solid #262626',
                    borderRadius: '6px',
                  }}
                  formatter={(v: number) => idr(v)}
                  labelFormatter={(l) => `Bulan ${l}`}
                />
                <ReferenceLine
                  y={target}
                  stroke="#f59e0b"
                  strokeDasharray="3 3"
                  label={{ value: `Target ${idrCompact(target)}`, fill: '#f59e0b', fontSize: 11 }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
