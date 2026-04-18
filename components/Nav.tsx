'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LayoutDashboard, ArrowRightLeft, TrendingUp, AlertTriangle, User, LogOut } from 'lucide-react';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transaksi', icon: ArrowRightLeft },
  { href: '/projection', label: 'Projection', icon: TrendingUp },
  { href: '/leaks', label: 'Leaks', icon: AlertTriangle },
  { href: '/profile', label: 'Profil', icon: User },
];

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function signOut() {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  }

  return (
    <nav className="border-b border-neutral-800 bg-neutral-950/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="font-bold">
            First<span className="text-emerald-400">100</span>
          </Link>
          <div className="hidden md:flex gap-1">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'px-3 py-1.5 rounded-md text-sm flex items-center gap-2 transition-colors',
                  pathname === href
                    ? 'bg-neutral-800 text-neutral-100'
                    : 'text-neutral-400 hover:text-neutral-100 hover:bg-neutral-900',
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={signOut}>
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
      <div className="md:hidden flex gap-1 px-6 pb-2 overflow-x-auto">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'px-3 py-1.5 rounded-md text-xs flex items-center gap-1.5 whitespace-nowrap',
              pathname === href ? 'bg-neutral-800' : 'text-neutral-400',
            )}
          >
            <Icon className="w-3 h-3" />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
