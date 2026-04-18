import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export const createClient = () => {
  const cookieStore = cookies();
  type CookieList = ReturnType<typeof cookieStore.getAll>;

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (all: CookieList) => {
          try {
            all.forEach(({ name, value }) => cookieStore.set(name, value));
          } catch {
            // Called from a Server Component - can be ignored if middleware refreshes session
          }
        },
      },
    },
  );
};
