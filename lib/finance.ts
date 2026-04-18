// Future value with monthly contributions, compounded monthly.
export function projectWealth(opts: {
  currentPrincipal: number;
  monthlyContribution: number;
  annualReturnPct: number;
  months: number;
}) {
  const { currentPrincipal, monthlyContribution, annualReturnPct, months } = opts;
  const r = annualReturnPct / 100 / 12;
  const series: { month: number; value: number }[] = [];
  let balance = currentPrincipal;
  for (let m = 1; m <= months; m++) {
    balance = balance * (1 + r) + monthlyContribution;
    series.push({ month: m, value: Math.round(balance) });
  }
  return series;
}

// Solve for months to reach target. Binary search over FV formula.
export function monthsToTarget(opts: {
  currentPrincipal: number;
  monthlyContribution: number;
  annualReturnPct: number;
  target: number;
}) {
  const { currentPrincipal, monthlyContribution, annualReturnPct, target } = opts;
  if (currentPrincipal >= target) return 0;
  if (monthlyContribution <= 0 && annualReturnPct <= 0) return Infinity;

  const r = annualReturnPct / 100 / 12;
  const fv = (n: number) =>
    currentPrincipal * Math.pow(1 + r, n) +
    (r === 0
      ? monthlyContribution * n
      : (monthlyContribution * (Math.pow(1 + r, n) - 1)) / r);

  let lo = 0;
  let hi = 1200; // cap 100 years
  if (fv(hi) < target) return Infinity;
  while (hi - lo > 1) {
    const mid = Math.floor((lo + hi) / 2);
    if (fv(mid) >= target) hi = mid;
    else lo = mid;
  }
  return hi;
}

export interface Leak {
  category: string;
  monthlyAverage: number;
  shareOfSpending: number;
  projected10yAt8: number;
  message: string;
}

const LIFESTYLE_LEAKS = new Set([
  'coffee',
  'subscriptions',
  'dining',
  'shopping',
  'entertainment',
  'ride-hailing',
  'food delivery',
]);

export function detectLeaks(
  expenses: { category: string; amount: number; occurred_at: string }[],
  opts: { minShare?: number; annualReturnPct?: number } = {},
): Leak[] {
  const minShare = opts.minShare ?? 0.1;
  const ret = opts.annualReturnPct ?? 8;
  if (!expenses.length) return [];

  const byCat = new Map<string, { total: number; months: Set<string> }>();
  for (const e of expenses) {
    const ym = e.occurred_at.slice(0, 7);
    const entry = byCat.get(e.category) ?? { total: 0, months: new Set() };
    entry.total += e.amount;
    entry.months.add(ym);
    byCat.set(e.category, entry);
  }
  const totalSpend = expenses.reduce((s, e) => s + e.amount, 0);

  const leaks: Leak[] = [];
  for (const [category, { total, months }] of byCat) {
    const monthlyAvg = total / Math.max(months.size, 1);
    const share = total / totalSpend;
    if (share < minShare && !LIFESTYLE_LEAKS.has(category.toLowerCase())) continue;

    const fvSeries = projectWealth({
      currentPrincipal: 0,
      monthlyContribution: monthlyAvg,
      annualReturnPct: ret,
      months: 120,
    });
    const projected = fvSeries[fvSeries.length - 1].value;

    leaks.push({
      category,
      monthlyAverage: Math.round(monthlyAvg),
      shareOfSpending: share,
      projected10yAt8: projected,
      message:
        `Jika kamu mengalihkan ~${Math.round(monthlyAvg).toLocaleString('id-ID')} IDR/bulan ` +
        `dari "${category}" ke investasi dengan return ${ret}%, dalam 10 tahun bisa menjadi ` +
        `${projected.toLocaleString('id-ID')} IDR.`,
    });
  }
  return leaks.sort((a, b) => b.monthlyAverage - a.monthlyAverage);
}
