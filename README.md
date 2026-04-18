# Hectomil

Your path to eight zeros. Personal wealth tracker untuk mencapai 100 juta pertamamu.

Built with Next.js 14, React, TailwindCSS, ShadCN UI, and Supabase.

## Fitur

- **Authentication** — signup, login, profil
- **Dashboard** — cash balance, total invested, net worth, savings rate, progress bar
- **Transaction Tracker** — catat income, expense, investasi
- **Wealth Projection** — compound interest calculator dengan chart interaktif
- **Leak Detector** — deteksi kebocoran pengeluaran dan potensi investasinya

---

## Prerequisites

Sebelum mulai, pastikan kamu sudah install:

- **Node.js 18.17 atau lebih baru** ([download](https://nodejs.org))
  - Cek versi: `node -v`
  - Kalau masih Node 14 atau 16, upgrade dulu!
- **Akun Supabase** (gratis di [supabase.com](https://supabase.com))

---

## Setup — Step by Step

### 1. Install dependencies

```bash
npm install
```

### 2. Setup Supabase project

1. Buat project baru di [supabase.com/dashboard](https://supabase.com/dashboard)
2. Tunggu sampai status jadi "Healthy"
3. Buka **Project Settings → API**, catat:
   - `Project URL`
   - `anon public` key (ini yang dipakai client)

### 3. Run database schema

1. Di Supabase dashboard, buka **SQL Editor**
2. Klik **New Query**
3. Copy isi file `supabase/schema.sql` ke editor
4. Klik **Run**

Seharusnya muncul "Success" tanpa error.

### 4. Configure authentication

Di Supabase dashboard:

1. **Authentication → Providers → Email**: enable
2. Untuk development, matikan "Confirm email" biar bisa langsung login
3. **Authentication → URL Configuration**:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: tambahkan `http://localhost:3000/**`

### 5. Setup environment variables

Copy `.env.local.example` jadi `.env.local`:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`, isi dengan URL + anon key dari step 2:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

### 6. Run dev server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

---

## First Flow — Uji Aplikasi

1. Ke `/signup`, daftar akun baru
2. Login otomatis ke `/dashboard`
3. Ke `/transactions`, tambah beberapa transaksi (income, expense, investment)
4. Kembali ke `/dashboard`, lihat angka terupdate
5. Coba `/projection` untuk main slider compound interest
6. Coba `/leaks` setelah punya expense beberapa hari

## Optional: Seed Demo Data

Biar dashboard langsung terlihat hidup dengan data 3 bulan:

1. Signup dulu di app
2. Di Supabase → **Authentication → Users**, copy UUID user kamu
3. Buka `supabase/seed.sql`, ganti `PASTE_USER_ID_HERE` dengan UUID tersebut
4. Run di SQL Editor

---

## Struktur Project

```
first100/
├── app/
│   ├── (auth)/              # login & signup (public)
│   ├── (app)/               # halaman protected
│   │   ├── dashboard/
│   │   ├── transactions/
│   │   ├── projection/
│   │   ├── leaks/
│   │   └── profile/
│   ├── layout.tsx
│   ├── globals.css
│   └── page.tsx             # landing page
├── components/
│   ├── ui/                  # shadcn primitives
│   ├── dashboard/
│   ├── transactions/
│   ├── projection/
│   ├── leaks/
│   ├── profile/
│   └── Nav.tsx
├── lib/
│   ├── supabase/            # client + server Supabase
│   ├── finance.ts           # compound interest + leak logic
│   ├── format.ts            # IDR formatting
│   └── utils.ts
├── supabase/
│   ├── schema.sql
│   └── seed.sql
├── middleware.ts            # auth gate
└── ...config files
```

---

## Design Decisions

- **Amounts as `bigint`**: stored as whole IDR (no decimals). Menghindari floating-point bug saat angka besar.
- **Row Level Security**: setiap baris hanya bisa diakses oleh pemiliknya. Non-negotiable untuk app keuangan.
- **Cash derived**: `cash = income − expense − investment`. Net worth = `cash + invested`. Tidak disimpan, selalu dihitung ulang agar konsisten.
- **Compound interest monthly**: return tahunan dibagi 12, kontribusi ditambahkan tiap bulan.
- **Leak threshold**: kategori di-flag kalau (a) menyumbang >10% total spend, atau (b) masuk daftar "lifestyle creep" (Coffee, Subscriptions, Shopping, dll).

---

## Troubleshooting

**"You are using Node.js 14.x"**
→ Upgrade Node ke 18.17+.

**"Invalid API key"**
→ Cek `.env.local`. Restart dev server setelah edit (env vars tidak hot-reload).

**Signup sukses tapi profile tidak terbuat**
→ Trigger `on_auth_user_created` belum ke-create. Jalankan ulang `schema.sql`.

**"new row violates row-level security policy"**
→ RLS policy belum apply. Pastikan semua `create policy` di schema.sql sudah dijalankan.

**Dashboard kosong padahal sudah tambah transaksi**
→ Cek view `user_totals` ada di **Database → Views**. Kalau tidak ada, run schema.sql lagi.

---

## Next Steps

Ide untuk iterasi berikutnya:

- Edit transaksi (saat ini cuma create + delete)
- Custom categories per user
- Monthly/yearly reports dengan chart
- Export data ke CSV
- Multi-currency support
- Email digest mingguan via Supabase Edge Functions
