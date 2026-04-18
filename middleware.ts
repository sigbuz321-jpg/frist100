import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  type CookieList = ReturnType<typeof req.cookies.getAll>;
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (all: CookieList) =>
          all.forEach(({ name, value }) => res.cookies.set(name, value)),
      },
    },
  );
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const p = req.nextUrl.pathname;
  const protectedPath =
    p.startsWith('/dashboard') ||
    p.startsWith('/transactions') ||
    p.startsWith('/projection') ||
    p.startsWith('/leaks') ||
    p.startsWith('/profile');

  if (protectedPath && !user) {
    return NextResponse.redirect(new URL('/login', req.url));
  }
  if ((p === '/login' || p === '/signup') && user) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }
  return res;
}

export const config = { matcher: ['/((?!_next|api|.*\\..*).*)'] };
