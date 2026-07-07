import type { Metadata } from 'next';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import SetupNotice from '@/components/platform/SetupNotice';
import LoginForm from './LoginForm';

export const metadata: Metadata = {
  title: 'Client login',
  description: 'Sign in to your Forge Studio client portal.',
  robots: { index: false },
};

export default function LoginPage() {
  if (!isSupabaseConfigured) return <SetupNotice area="login" />;
  return <LoginForm />;
}
