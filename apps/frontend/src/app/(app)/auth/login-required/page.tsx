import Link from 'next/link';
import { AuthCard } from '@gitroom/frontend/components/auth/auth.card';

export const metadata = { title: 'Sign In Required - Afintrix' };

export default async function LoginRequiredPage() {
  return (
    <AuthCard
      title="Sign In Required"
      lead="Sign in to use the wizard that prepares API requests."
    >
      <Link href="/auth/login" className="afx-a-back">
        Go to sign in
      </Link>
    </AuthCard>
  );
}
