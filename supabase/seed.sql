-- =========================================================
-- First100 — Seed Data (90 hari, realistis)
--
-- CARA PAKAI:
-- 1. Signup dulu di aplikasi
-- 2. Ambil User UID dari Supabase Dashboard → Authentication → Users
-- 3. Ganti 'PASTE_USER_ID_HERE' di bawah dengan UUID kamu
-- 4. Run di Supabase SQL Editor
-- =========================================================

do $$
declare
  uid uuid := 'PASTE_USER_ID_HERE'::uuid;  -- <-- GANTI INI
  i int;
begin
  -- Bersihkan data demo lama milik user ini
  delete from public.transactions where user_id = uid;

  -- ===== INCOME =====
  insert into public.transactions (user_id, type, amount, category, note, occurred_at) values
    (uid, 'income', 12000000, 'Salary',    'Gaji bulan ini',     current_date - interval '5 days'),
    (uid, 'income', 12000000, 'Salary',    'Gaji bulan lalu',    current_date - interval '35 days'),
    (uid, 'income', 12000000, 'Salary',    'Gaji 2 bulan lalu',  current_date - interval '65 days'),
    (uid, 'income',  2500000, 'Freelance', 'Project website',    current_date - interval '20 days'),
    (uid, 'income',  1500000, 'Bonus',     'Bonus kinerja',      current_date - interval '50 days');

  -- ===== EXPENSE: fixed monthly =====
  for i in 0..2 loop
    insert into public.transactions (user_id, type, amount, category, note, occurred_at) values
      (uid, 'expense', 3500000, 'Rent',      'Kontrakan',     current_date - (i * 30 || ' days')::interval),
      (uid, 'expense',  450000, 'Utilities', 'Listrik + air', current_date - (i * 30 + 2 || ' days')::interval),
      (uid, 'expense',  200000, 'Utilities', 'Internet',      current_date - (i * 30 + 3 || ' days')::interval);
  end loop;

  -- Food (selang-seling)
  for i in 0..89 loop
    if i % 2 = 0 then
      insert into public.transactions (user_id, type, amount, category, note, occurred_at)
      values (uid, 'expense', 35000 + (random() * 40000)::int, 'Food',
              'Makan siang', current_date - (i || ' days')::interval);
    end if;
  end loop;

  -- Coffee (leak klasik)
  for i in 0..89 loop
    if i % 2 = 1 then
      insert into public.transactions (user_id, type, amount, category, note, occurred_at)
      values (uid, 'expense', 35000 + (random() * 20000)::int, 'Coffee',
              'Kopi', current_date - (i || ' days')::interval);
    end if;
  end loop;

  -- Transport
  for i in 0..89 loop
    if i % 3 = 0 then
      insert into public.transactions (user_id, type, amount, category, note, occurred_at)
      values (uid, 'expense', 25000 + (random() * 30000)::int, 'Transport',
              'Gojek/Grab', current_date - (i || ' days')::interval);
    end if;
  end loop;

  -- Subscriptions
  for i in 0..2 loop
    insert into public.transactions (user_id, type, amount, category, note, occurred_at) values
      (uid, 'expense',  54000, 'Subscriptions', 'Spotify',  current_date - (i * 30 + 5 || ' days')::interval),
      (uid, 'expense', 186000, 'Subscriptions', 'Netflix',  current_date - (i * 30 + 7 || ' days')::interval),
      (uid, 'expense',  99000, 'Subscriptions', 'iCloud',   current_date - (i * 30 + 10 || ' days')::interval);
  end loop;

  -- Entertainment & Shopping (sesekali)
  insert into public.transactions (user_id, type, amount, category, note, occurred_at) values
    (uid, 'expense', 250000, 'Entertainment', 'Nonton bioskop', current_date - interval '12 days'),
    (uid, 'expense', 180000, 'Entertainment', 'Konser',         current_date - interval '45 days'),
    (uid, 'expense', 750000, 'Shopping',      'Sepatu',         current_date - interval '22 days'),
    (uid, 'expense', 420000, 'Shopping',      'Baju',           current_date - interval '55 days'),
    (uid, 'expense', 320000, 'Shopping',      'Skincare',       current_date - interval '8 days');

  -- ===== INVESTMENT =====
  for i in 0..2 loop
    insert into public.transactions (user_id, type, amount, category, note, occurred_at) values
      (uid, 'investment', 1500000, 'Mutual Fund', 'DCA reksadana', current_date - (i * 30 + 1 || ' days')::interval),
      (uid, 'investment',  500000, 'Stocks',      'BBCA',          current_date - (i * 30 + 15 || ' days')::interval);
  end loop;

  insert into public.transactions (user_id, type, amount, category, note, occurred_at) values
    (uid, 'investment', 2000000, 'Stocks', 'BBRI lot tambahan', current_date - interval '40 days'),
    (uid, 'investment', 1000000, 'Crypto', 'BTC DCA',           current_date - interval '25 days');

  raise notice 'Seed data berhasil dibuat untuk user %', uid;
end $$;
