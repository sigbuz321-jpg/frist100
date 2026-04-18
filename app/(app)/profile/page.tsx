import { createClient } from '@/lib/supabase/server';
import ProfileForm from '@/components/profile/ProfileForm';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user!.id)
    .single();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Profil</h1>
        <p className="text-neutral-400 text-sm">
          Atur target kekayaan dan asumsi return tahunan kamu.
        </p>
      </header>

      <ProfileForm
        email={user!.email ?? ''}
        fullName={profile?.full_name ?? ''}
        targetAmount={Number(profile?.target_amount ?? 100_000_000)}
        expectedReturn={Number(profile?.expected_return ?? 8)}
      />
    </div>
  );
}
